/**
 * COFFEE LEBAS — home banner slider.
 *
 * The track is shifted with a single transform (RTL-aware), so the slides move
 * as one piece instead of relying on scroll offsets. Arrows, dots, swipe and a
 * gentle autoplay are layered on top; autoplay pauses on hover, focus, touch and
 * a hidden tab, and is off entirely with reduced motion.
 */
(function () {
  'use strict';

  var AUTOPLAY_MS = 6500;
  var SWIPE_MIN = 45;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-banner-slider]').forEach(function (root) {
    var track = root.querySelector('[data-slider-track]');
    var slides = Array.prototype.slice.call(root.querySelectorAll('[data-slide]'));
    var prevBtn = root.querySelector('[data-slider-prev]');
    var nextBtn = root.querySelector('[data-slider-next]');
    var dotsRoot = root.querySelector('[data-slider-dots]');

    if (!track || slides.length < 2) return;

    var rtl = window.getComputedStyle(track).direction === 'rtl';
    var index = 0;
    var dots = [];
    var timer = null;
    var startX = 0;

    function render() {
      var shift = (rtl ? index : -index) * 100;
      track.style.transform = 'translate3d(' + shift + '%, 0, 0)';

      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');

        var link = slide.querySelector('a');
        if (link) link.tabIndex = active ? 0 : -1;
      });

      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
        if (i === index) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    }

    function goTo(next) {
      index = (next + slides.length) % slides.length;
      render();
    }

    if (dotsRoot) {
      slides.forEach(function (slide, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'banner-slider__dot';
        dot.setAttribute('aria-label', 'نمایش بنر ' + (i + 1));
        dot.addEventListener('click', function () {
          stop();
          goTo(i);
        });
        dotsRoot.appendChild(dot);
        dots.push(dot);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        stop();
        goTo(index - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        stop();
        goTo(index + 1);
      });
    }

    root.addEventListener(
      'touchstart',
      function (event) {
        startX = event.touches[0] ? event.touches[0].clientX : 0;
      },
      { passive: true }
    );

    root.addEventListener(
      'touchend',
      function (event) {
        var touch = event.changedTouches[0];
        if (!touch || !startX) return;

        var delta = touch.clientX - startX;
        startX = 0;
        if (Math.abs(delta) < SWIPE_MIN) return;

        stop();
        goTo(index + (delta > 0 ? -1 : 1));
      },
      { passive: true }
    );

    function start() {
      if (reduceMotion.matches || timer) return;
      timer = window.setInterval(function () {
        goTo(index + 1);
      }, AUTOPLAY_MS);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    ['mouseenter', 'focusin', 'touchstart'].forEach(function (type) {
      root.addEventListener(type, stop, { passive: true });
    });
    ['mouseleave', 'focusout'].forEach(function (type) {
      root.addEventListener(type, start);
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    render();
    start();
  });
})();
