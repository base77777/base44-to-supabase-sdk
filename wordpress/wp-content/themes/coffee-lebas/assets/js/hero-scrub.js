/**
 * COFFEE LEBAS — scroll-scrubbed hero film.
 *
 * Vanilla port of the approved React implementation. The clip is never played:
 * no autoplay, no loop, and play() is never called. Scroll position alone drives
 * video.currentTime, so the scene moves exactly while the page moves — forwards,
 * backwards, and it freezes on the frame the user stops at.
 *
 * Smoothness strategy:
 *   1. the scroll listener only stores a target progress (passive, no DOM work);
 *   2. one requestAnimationFrame loop eases the rendered progress toward it with
 *      frame-rate independent smoothing (~85ms time constant);
 *   3. only ONE seek is ever in flight: the loop records the time it wants and the
 *      next seek is issued from the `seeked` handler, so the media element is
 *      never flooded with seeks it would silently drop and restart (that flooding
 *      is what makes a scrubbed film feel stiff and lag behind the wheel);
 *   4. the loop stops as soon as it converges — an idle page does no work.
 *
 * Encoding (see assets/videos): H.264, faststart, a keyframe every ~0.25s.
 * Dense keyframes are what makes random seeking fast; a default 2–5s GOP is the
 * usual cause of stuttering scrub video.
 */
(function () {
  'use strict';

  var SMOOTHING_MS = 85;
  var MIN_SEEK = 0.018;
  var TEXT_FADE_END = 0.3;

  function init() {
    var hero = document.querySelector('[data-hero]');
    if (!hero) return;

    var stage = hero.querySelector('[data-hero-stage]');
    var video = hero.querySelector('[data-hero-video]');
    var content = hero.querySelector('[data-hero-content]');
    var loader = hero.querySelector('[data-hero-loader]');
    if (!stage || !video) return;

    // Reduced motion: static frame, no runway, no video download.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.classList.add('hero--static');
      if (loader) loader.remove();
      return;
    }

    var source = window.matchMedia('(max-width: 820px)').matches
      ? hero.getAttribute('data-mobile-src')
      : hero.getAttribute('data-desktop-src');

    var top = 0;
    var runway = 1;
    var duration = 0;
    var target = 0;
    var eased = 0;
    var raf = 0;
    var prev = 0;
    var ready = false;
    var revealTimer = 0;

    var header = document.querySelector('[data-site-header]');

    function measure() {
      if (header) hero.style.setProperty('--hero-offset', header.offsetHeight + 'px');
      top = hero.getBoundingClientRect().top + window.scrollY;
      runway = Math.max(1, hero.offsetHeight - stage.offsetHeight);
    }

    function paintText() {
      if (!content) return;
      var fade = Math.min(1, eased / TEXT_FADE_END);
      content.style.opacity = String(1 - fade);
      content.style.transform = 'translate3d(0,' + (-fade * 26).toFixed(1) + 'px,0)';
      content.style.visibility = fade >= 1 ? 'hidden' : '';
    }

    // Seeking is the expensive part of a scrub: the decoder has to walk from the
    // nearest keyframe. Writing currentTime again before the previous seek has
    // committed makes Chrome abandon it and restart, which measured at ~2
    // completed seeks per second instead of ~30 when they are queued one by one.
    var seeking = false;
    var wanted = -1;
    var seekAt = 0;

    function seekTo(time) {
      if (seeking) {
        wanted = time;
        return;
      }
      if (Math.abs(time - video.currentTime) <= MIN_SEEK) return;
      seeking = true;
      seekAt = performance.now();
      wanted = -1;
      video.currentTime = time;
    }

    function onSeeked() {
      seeking = false;
      if (wanted < 0) return;
      var next = wanted;
      wanted = -1;
      seekTo(next);
    }

    function loop(now) {
      var dt = prev ? Math.min(now - prev, 48) : 16.7;
      prev = now;

      eased += (target - eased) * (1 - Math.exp(-dt / SMOOTHING_MS));
      if (Math.abs(target - eased) < 0.0005) eased = target;

      // Watchdog: a media element that never reports `seeked` (error, unseekable
      // source) must not leave the queue locked and the loop spinning.
      if (seeking && now - seekAt > 600) seeking = false;

      if (duration > 0) seekTo(Math.min(eased * duration, duration - 0.02));
      paintText();

      if (eased === target && !seeking && wanted < 0) {
        raf = 0;
        prev = 0;
        return;
      }
      raf = window.requestAnimationFrame(loop);
    }

    function start() {
      if (raf) return;
      prev = 0;
      raf = window.requestAnimationFrame(loop);
    }

    function read() {
      var progress = (window.scrollY - top) / runway;
      target = progress < 0 ? 0 : progress > 1 ? 1 : progress;
    }

    function onScroll() {
      if (!ready) return;
      read();
      start();
    }

    function onReady() {
      if (ready) return;
      ready = true;
      window.clearTimeout(revealTimer);
      duration = isFinite(video.duration) ? video.duration : 0;
      video.pause();
      stage.classList.add('is-ready');
      if (loader) loader.remove();
      measure();
      read();
      if (target > 0) start();
      else paintText();
    }

    function onError() {
      // Broken film: fall back to the static poster instead of a blank hero.
      hero.classList.add('hero--static');
      if (loader) loader.remove();
    }

    function onResize() {
      measure();
      if (ready) {
        read();
        start();
      }
    }

    video.addEventListener('loadedmetadata', function () {
      duration = isFinite(video.duration) ? video.duration : 0;
      video.pause();
    });
    video.addEventListener('canplay', onReady);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    if ('ResizeObserver' in window && header) {
      new window.ResizeObserver(function () {
        measure();
        if (ready) {
          read();
          start();
        }
      }).observe(header);
    }

    measure();

    if (source) {
      video.src = source;
      video.load();
    }

    if (video.readyState >= 3) onReady();
    // Never leave the hero on its poster if `canplay` never arrives.
    revealTimer = window.setTimeout(onReady, 7000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
