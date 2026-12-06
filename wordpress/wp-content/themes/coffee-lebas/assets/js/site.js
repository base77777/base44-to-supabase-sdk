/**
 * COFFEE LEBAS — site behaviour.
 *
 * Vanilla JS, no dependencies. Everything here is progressive: with JavaScript
 * off the site still navigates, filters (GET form) and checks out.
 */
(function () {
  'use strict';

  var CL = window.CL || {};

  document.documentElement.classList.add('js');

  /* ---------------------------------------------------------------------
   * Header scroll state
   * ------------------------------------------------------------------ */
  var header = document.querySelector('[data-site-header]');
  if (header) {
    var setScrolled = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });
  }

  /* ---------------------------------------------------------------------
   * Overlays: mobile menu, search, cart drawer
   * ------------------------------------------------------------------ */
  var scrollLocked = false;

  function lockScroll(locked) {
    if (locked === scrollLocked) return;
    scrollLocked = locked;
    document.body.classList.toggle('is-locked', locked);
  }

  function makeOverlay(rootSelector, openSelector, closeSelector, onOpen) {
    var root = document.querySelector(rootSelector);
    if (!root) return null;

    var lastFocus = null;

    function open() {
      lastFocus = document.activeElement;
      root.classList.add('is-open');
      root.setAttribute('aria-hidden', 'false');
      root.querySelectorAll('[tabindex="-1"]').forEach(function (node) {
        node.removeAttribute('tabindex');
      });
      lockScroll(true);
      if (onOpen) onOpen(root);
    }

    function close() {
      root.classList.remove('is-open');
      root.setAttribute('aria-hidden', 'true');
      lockScroll(false);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.querySelectorAll(openSelector).forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        open();
      });
    });

    root.querySelectorAll(closeSelector).forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        close();
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && root.classList.contains('is-open')) close();
    });

    return { root: root, open: open, close: close };
  }

  var search = makeOverlay('[data-search-overlay]', '[data-open-search]', '[data-close-search]', function (root) {
    window.setTimeout(function () {
      var input = root.querySelector('[data-search-input]');
      if (input) input.focus();
    }, 120);
  });

  makeOverlay('[data-mobile-menu]', '[data-open-menu]', '[data-close-menu]');
  var cartDrawer = makeOverlay('[data-cart-drawer]', '[data-open-cart]', '[data-close-cart]');
  makeOverlay('[data-filter-drawer]', '[data-open-filters]', '[data-close-filters]');

  /* ---------------------------------------------------------------------
   * Cart: open the drawer after any WooCommerce add-to-cart
   * ------------------------------------------------------------------ */
  if (window.jQuery) {
    window.jQuery(document.body).on('added_to_cart', function () {
      if (cartDrawer) cartDrawer.open();
    });
  }

  /* ---------------------------------------------------------------------
   * Reveal on scroll (the editorial rhythm)
   * ------------------------------------------------------------------ */
  var revealNodes = document.querySelectorAll('.reveal');
  if (revealNodes.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
      );
      revealNodes.forEach(function (node) {
        observer.observe(node);
      });
    } else {
      revealNodes.forEach(function (node) {
        node.classList.add('is-visible');
      });
    }
  }

  /* ---------------------------------------------------------------------
   * Wishlist (cookie + AJAX, no plugin required)
   * ------------------------------------------------------------------ */
  function setWishlistCookie(ids) {
    document.cookie =
      'cl_wishlist=' + ids.join(',') + ';path=/;max-age=' + 60 * 60 * 24 * 180 + ';samesite=lax';
  }

  function updateWishlistCount(count) {
    var badge = document.querySelector('.js-wishlist-count');
    if (!badge) return;
    badge.textContent = String(count).replace(/\d/g, function (digit) {
      return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
    });
    badge.hidden = count === 0;
  }

  document.querySelectorAll('[data-wishlist]').forEach(function (button) {
    button.addEventListener('click', function () {
      var id = button.getAttribute('data-wishlist');
      if (!id) return;

      var body = new FormData();
      body.append('action', 'cl_toggle_wishlist');
      body.append('nonce', CL.nonce || '');
      body.append('product_id', id);

      fetch(CL.ajaxUrl, { method: 'POST', credentials: 'same-origin', body: body })
        .then(function (response) {
          return response.json();
        })
        .then(function (payload) {
          if (!payload || !payload.success) return;
          setWishlistCookie(payload.data.ids);
          updateWishlistCount(payload.data.count);
          button.classList.toggle('is-active', payload.data.active);
          button.setAttribute('aria-pressed', payload.data.active ? 'true' : 'false');
        })
        .catch(function () {
          /* Silent: the heart simply stays as it was. */
        });
    });
  });

  /* ---------------------------------------------------------------------
   * Newsletter
   * ------------------------------------------------------------------ */
  document.querySelectorAll('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var input = form.querySelector('input[type="email"]');
      var error = form.querySelector('.newsletter__error');
      var done = form.parentElement.querySelector('[data-newsletter-done]');
      var value = input ? input.value.trim() : '';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        if (error) error.hidden = false;
        if (input) input.setAttribute('aria-invalid', 'true');
        return;
      }

      if (error) error.hidden = true;
      if (input) input.removeAttribute('aria-invalid');

      var body = new FormData();
      body.append('action', 'cl_newsletter');
      body.append('nonce', CL.nonce || '');
      body.append('email', value);

      fetch(CL.ajaxUrl, { method: 'POST', credentials: 'same-origin', body: body })
        .then(function (response) {
          return response.json();
        })
        .then(function (payload) {
          if (payload && payload.success) {
            form.hidden = true;
            if (done) done.hidden = false;
          } else if (error) {
            error.hidden = false;
          }
        })
        .catch(function () {
          if (error) error.hidden = false;
        });
    });
  });

  /* ---------------------------------------------------------------------
   * Shop: sort, price labels, auto-submitted filters
   * ------------------------------------------------------------------ */
  document.querySelectorAll('select[data-auto-submit]').forEach(function (select) {
    select.addEventListener('change', function () {
      if (select.form) select.form.submit();
    });
  });

  var priceMin = document.querySelector('[data-price-min]');
  var priceMax = document.querySelector('[data-price-max]');
  if (priceMin && priceMax) {
    var format = function (value) {
      return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '٫').replace(/\d/g, function (digit) {
        return '۰۱۲۳۴۵۶۷۸۹'[Number(digit)];
      });
    };
    var paint = function () {
      var minLabel = document.querySelector('[data-price-min-label]');
      var maxLabel = document.querySelector('[data-price-max-label]');
      if (minLabel) minLabel.textContent = format(priceMin.value);
      if (maxLabel) maxLabel.textContent = format(priceMax.value);
    };
    priceMin.addEventListener('input', paint);
    priceMax.addEventListener('input', paint);
  }

  document.querySelectorAll('[data-filter-form]').forEach(function (form) {
    var timer = 0;
    form.addEventListener('change', function (event) {
      var target = event.target;
      if (!target || target.type === 'range') return;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        form.submit();
      }, 220);
    });
  });

  /* ---------------------------------------------------------------------
   * Quantity steppers on product and cart forms
   * ------------------------------------------------------------------ */
  document.querySelectorAll('.quantity input.qty').forEach(function (input) {
    if (input.parentElement.querySelector('.qty__btn')) return;

    var wrap = input.parentElement;
    var step = parseFloat(input.getAttribute('step')) || 1;

    var make = function (label, icon, delta) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'qty__btn';
      button.setAttribute('aria-label', label);
      button.textContent = icon;
      button.addEventListener('click', function () {
        var min = parseFloat(input.getAttribute('min')) || 1;
        var max = parseFloat(input.getAttribute('max')) || Infinity;
        var next = Math.min(max, Math.max(min, (parseFloat(input.value) || min) + delta * step));
        input.value = next;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
      return button;
    };

    wrap.classList.add('qty');
    wrap.insertBefore(make('کاهش تعداد', '−', -1), input);
    wrap.appendChild(make('افزایش تعداد', '+', 1));
  });
})();
