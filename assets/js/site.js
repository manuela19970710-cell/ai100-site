/* 深度进化 · 站点交互：导航、滚动入场、时间轴高亮 */
(function () {
  'use strict';

  /* --- 移动端导航 --- */
  var burger = document.querySelector('.nav-burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('nav-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --- 页头阴影 --- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* --- 滚动入场 --- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* --- 片头视频：静音自动播放，点击重播 --- */
  var reel = document.querySelector('.hero-reel video');
  if (reel) {
    reel.addEventListener('ended', function () { reel.classList.add('is-done'); });
    var tryPlay = function () {
      var p = reel.play();
      if (p && p.catch) { p.catch(function () {}); }
    };
    tryPlay();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { tryPlay(); }
    });
  }

  /* --- 时间轴目录高亮 --- */
  var tocLinks = document.querySelectorAll('.aside-toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var current = null;
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (current) current.classList.remove('active');
          current = map[e.target.id];
          if (current) current.classList.add('active');
        }
      });
    }, { rootMargin: '-15% 0px -70% 0px' });
    targets.forEach(function (t) { io2.observe(t); });
  }

  /* --- 当前年份 --- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
