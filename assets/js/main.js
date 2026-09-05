/* ============================================================
   Jim Ker — portfolio
   Small, dependency-free progressive enhancement:
   1. mobile navigation toggle
   2. active section highlighting in the nav
   3. header shadow on scroll
   4. gentle reveal-on-scroll for sections
   5. click-to-load video embeds (nothing loads from YouTube
      until the visitor actually presses play)
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. Mobile navigation ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close after choosing a destination, and on Escape.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* ---------- 2 & 3. Header state + active nav link ---------- */
  var header = document.getElementById('site-header');

  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (window.scrollY < 120) {
      navLinks.forEach(function (link) { link.classList.remove('is-active'); });
    }
  }, { passive: true });

  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---------- 4. Reveal on scroll ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealTargets = document.querySelectorAll('.section .wrap > *, .hero-copy, .hero-portrait');

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });

    Array.prototype.forEach.call(revealTargets, function (el) {
      el.classList.add('reveal');
      revealer.observe(el);
    });
  }

  /* ---------- 5. Click-to-load video ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.video-embed'), function (button) {
    button.addEventListener('click', function () {
      var id = button.getAttribute('data-video-id');
      if (!id || id === 'REPLACE_ID') {
        console.warn('Set data-video-id on this .video-embed to enable playback.');
        return;
      }
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      frame.title = button.getAttribute('aria-label') || 'Video player';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture';
      frame.allowFullscreen = true;
      button.textContent = '';
      button.appendChild(frame);
      button.style.cursor = 'default';
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
