/**
 * COFFEE LEBAS — product detail behaviour.
 *
 * Two enhancements over WooCommerce's own form:
 *   1. the gallery switches the main image (the design has no slider);
 *   2. the attribute <select>s are mirrored as colour swatches / size buttons.
 *      The selects stay in the DOM and remain the source of truth, so stock,
 *      variation matching and add-to-cart keep working exactly as WooCommerce
 *      implements them.
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * Gallery
   * ------------------------------------------------------------------ */
  var main = document.querySelector('[data-gallery-main]');
  if (main) {
    var mainImg = main.querySelector('img');

    document.querySelectorAll('[data-gallery-thumb]').forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        if (!mainImg) return;

        var full = thumb.getAttribute('data-full');
        var srcset = thumb.getAttribute('data-srcset');
        if (!full) return;

        mainImg.src = full;
        if (srcset) mainImg.setAttribute('srcset', srcset);
        else mainImg.removeAttribute('srcset');

        document.querySelectorAll('[data-gallery-thumb]').forEach(function (node) {
          node.classList.remove('is-active');
          node.setAttribute('aria-selected', 'false');
        });
        thumb.classList.add('is-active');
        thumb.setAttribute('aria-selected', 'true');
      });
    });
  }

  /* ---------------------------------------------------------------------
   * Variation selects → swatches / size buttons
   * ------------------------------------------------------------------ */
  // Mirrors cl_color_hex() in inc/template-functions.php. A term's own
  // `color_hex` meta wins on the server; this map only covers the common
  // palette so a swatch never renders colourless.
  var HEX = {
    black: '#252323',
    cream: '#f7f1eb',
    rose: '#d8a9a8',
    beige: '#e3d4c5',
    taupe: '#9b8278',
    brown: '#6b4f42',
    green: '#5d6b52',
    blue: '#4a5d72',
    white: '#ffffff',
    red: '#9c3d3d',
    navy: '#2b3a4a',
    gray: '#8d8781',
    grey: '#8d8781',
    pink: '#d8a9a8'
  };

  function hexFor(value, label) {
    var key = ((value || '') + ' ' + (label || '')).toLowerCase();
    var found = null;

    Object.keys(HEX).forEach(function (name) {
      if (!found && key.indexOf(name) !== -1) found = HEX[name];
    });

    return found;
  }

  function triggerChange(select) {
    if (window.jQuery) {
      window.jQuery(select).trigger('change');
    } else {
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  document.querySelectorAll('.variations select').forEach(function (select) {
    var row = select.closest('td') || select.parentElement;
    if (!row) return;

    var isColor = select.name.indexOf('pa_color') !== -1;
    var wrap = document.createElement('div');
    wrap.className = 'pdp__option-btns';

    function sync() {
      var current = select.value;

      wrap.querySelectorAll('.pdp__option-btn').forEach(function (button) {
        var value = button.getAttribute('data-value');
        var option = null;

        Array.prototype.forEach.call(select.options, function (candidate) {
          if (candidate.value === value) option = candidate;
        });

        var isDisabled = !option || option.disabled;
        var isActive = value === current;

        button.disabled = isDisabled;
        button.classList.toggle('is-out', isDisabled);
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    }

    Array.prototype.forEach.call(select.options, function (option) {
      if (!option.value) return;

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pdp__option-btn';
      button.setAttribute('data-value', option.value);
      button.setAttribute('aria-pressed', 'false');

      if (isColor) {
        var hex = hexFor(option.value, option.text);
        if (hex) {
          var dot = document.createElement('span');
          dot.className = 'pdp__color';
          dot.style.background = hex;
          button.appendChild(dot);
        }
      }

      var label = document.createElement('span');
      label.textContent = option.text;
      button.appendChild(label);

      button.addEventListener('click', function () {
        if (button.disabled) return;
        select.value = option.value;
        triggerChange(select);
        sync();
      });

      wrap.appendChild(button);
    });

    row.appendChild(wrap);
    select.classList.add('pdp__select--hidden');

    select.addEventListener('change', sync);

    if (window.jQuery && select.form) {
      window.jQuery(select.form).on('woocommerce_update_variation_values', sync);
      window.jQuery(select.form).on('reset_data', function () {
        window.setTimeout(sync, 0);
      });
    }

    sync();
  });

  /* ---------------------------------------------------------------------
   * Sticky mobile bar
   * ------------------------------------------------------------------ */
  var jump = document.querySelector('[data-scroll-to-cart]');
  if (jump) {
    jump.addEventListener('click', function () {
      var form = document.querySelector('.pdp form.cart');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
