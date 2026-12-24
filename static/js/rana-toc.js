/*
 * Rana Blog UX Layer:
 * 1) 精准文章目录跳转与高亮（绝不修改地址栏 URL，绝不被主题原生脚本干扰）
 * 2) 站内链接悬停/触碰预取（点击归档、关于、文章近乎瞬切）
 * 3) 顶部导航当前页高亮
 */
(function () {
  "use strict";

  var HEADER_OFFSET = 84; // 避开 60px 顶部导航栏 + 24px 舒适视觉留白
  var lockTargetId = null;
  var lockReleaseTimer = null;
  var pinTimers = [];
  var spyRaf = 0;

  /* ---------- 1. 工具函数 ---------- */
  function decodeHash(hash) {
    if (!hash || hash === "#") return "";
    var raw = hash.charAt(0) === "#" ? hash.slice(1) : hash;
    try {
      return decodeURIComponent(raw);
    } catch (_) {
      return raw;
    }
  }

  function clearPins() {
    pinTimers.forEach(function (t) { clearTimeout(t); });
    pinTimers = [];
  }

  function releaseLock() {
    clearPins();
    if (lockReleaseTimer) {
      clearTimeout(lockReleaseTimer);
      lockReleaseTimer = null;
    }
    lockTargetId = null;
  }

  // 用户一旦主动滚动/触摸/按键，立即释放二次校准与高亮锁，绝不抢滚动条
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      // 点击目录本身不立即清锁
      if (e.target && e.target.closest && e.target.closest(".sidebar-toc-wrapper, .header-anchor")) return;
      if (pinTimers.length || lockTargetId) {
        releaseLock();
        scheduleSpy();
      }
    }, { passive: true });
  });

  /* ---------- 2. 侧栏仅展示文章目录 + 顶部导航当前态 ---------- */
  function showTocOnly() {
    var sidebar = document.getElementById("sidebar");
    if (sidebar && sidebar.querySelector(".sidebar-toc-sidebar")) {
      sidebar.querySelectorAll(".sidebar-common-sidebar, .sidebar-btn-wrapper").forEach(function (el) {
        el.style.display = "none";
      });
      sidebar.querySelectorAll(".sidebar-toc-sidebar").forEach(function (el) {
        el.classList.remove("hidden");
        el.style.display = "flex";
      });
    }
    highlightTopNav();
  }

  function normalizePath(p) {
    return (p || "/").replace(/index\.html$/, "").replace(/\/+$/, "") || "/";
  }

  function highlightTopNav() {
    var cur = normalizePath(window.location.pathname);
    document.querySelectorAll("#main-nav .main-nav-link-wrap").forEach(function (a) {
      try {
        var linkPath = normalizePath(new URL(a.href, window.location.origin).pathname);
        a.classList.toggle("rana-nav-active", linkPath === cur);
      } catch (_) {}
    });
  }

  /* ---------- 3. 目录高亮与自动跟随 ---------- */
  function getTocLinks() {
    return Array.prototype.slice.call(
      document.querySelectorAll('#sidebar .sidebar-toc-wrapper a[href^="#"], #mobile-nav .sidebar-toc-wrapper a[href^="#"]')
    );
  }

  function getHeadings() {
    var article = document.querySelector(".article-entry");
    if (!article) return [];
    return Array.prototype.slice.call(
      article.querySelectorAll("h1[id], h2[id], h3[id], h4[id], h5[id], h6[id]")
    );
  }

  function setActiveToc(activeId, scrollSidebar) {
    if (!activeId) return;
    var links = getTocLinks();
    if (!links.length) return;

    var activeDesktopLi = null;

    links.forEach(function (link) {
      var li = link.parentElement;
      if (!li) return;
      li.classList.remove("active", "current");
    });

    links.forEach(function (link) {
      var hrefId = decodeHash(link.getAttribute("href"));
      if (hrefId === activeId) {
        var li = link.parentElement;
        if (!li) return;
        li.classList.add("active", "current");
        // 同步高亮祖先 li，方便嵌套层级清晰可见
        var p = li.parentElement;
        while (p && !p.classList.contains("sidebar-toc-wrapper")) {
          if (p.tagName === "LI") p.classList.add("active");
          p = p.parentElement;
        }
        if (link.closest("#sidebar")) activeDesktopLi = li;
      }
    });

    // 自动滚动左侧目录容器，使当前高亮项始终处于可视区域
    if (scrollSidebar && activeDesktopLi) {
      var wrapper = document.querySelector("#sidebar .sidebar-toc-wrapper");
      if (wrapper && wrapper.scrollHeight > wrapper.clientHeight + 8) {
        var wRect = wrapper.getBoundingClientRect();
        var lRect = activeDesktopLi.getBoundingClientRect();
        if (lRect.top < wRect.top + 36 || lRect.bottom > wRect.bottom - 36) {
          var nextTop = wrapper.scrollTop + (lRect.top - wRect.top) - wrapper.clientHeight * 0.4;
          wrapper.scrollTo({ top: Math.max(0, nextTop), behavior: "smooth" });
        }
      }
    }
  }

  function computeActiveHeading() {
    if (lockTargetId) {
      setActiveToc(lockTargetId, false);
      return;
    }
    var headings = getHeadings();
    if (!headings.length) return;

    // 当滚动到页面最底部时，高亮最后一个小节
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    var active = headings[0];
    if (atBottom) {
      active = headings[headings.length - 1];
    } else {
      var threshold = HEADER_OFFSET + 20;
      for (var i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top <= threshold) {
          active = headings[i];
        } else {
          break;
        }
      }
    }
    if (active && active.id) {
      setActiveToc(active.id, true);
    }
  }

  function scheduleSpy() {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(function () {
      spyRaf = 0;
      computeActiveHeading();
    });
  }

  /* ---------- 4. 精准滚动到标题（绝不污染地址栏 URL） ---------- */
  function flashHeading(el) {
    el.classList.remove("rana-heading-flash");
    void el.offsetWidth;
    el.classList.add("rana-heading-flash");
    setTimeout(function () { el.classList.remove("rana-heading-flash"); }, 1000);
  }

  function instantScrollToY(y) {
    var htmlEl = document.documentElement;
    var prev = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = "auto";
    window.scrollTo(0, Math.max(0, Math.round(y)));
    htmlEl.style.scrollBehavior = prev;
  }

  function scrollToHeadingById(id) {
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;

    releaseLock();
    lockTargetId = id;
    setActiveToc(id, true);

    var alignNow = function () {
      if (lockTargetId !== id) return;
      var curTop = target.getBoundingClientRect().top;
      if (Math.abs(curTop - HEADER_OFFSET) > 2) {
        instantScrollToY(window.scrollY + curTop - HEADER_OFFSET);
      }
      setActiveToc(id, false);
    };

    instantScrollToY(window.scrollY + target.getBoundingClientRect().top - HEADER_OFFSET);
    requestAnimationFrame(alignNow);

    // 二次校准：应对 KaTeX 公式或图片延迟布局导致的微小偏移（用户手动滚动时自动取消）
    pinTimers = [60, 180, 340].map(function (ms) {
      return setTimeout(alignNow, ms);
    });

    lockReleaseTimer = setTimeout(function () {
      lockTargetId = null;
      lockReleaseTimer = null;
      computeActiveHeading();
    }, 420);

    flashHeading(target);
  }

  // 捕获阶段唯一接管所有目录和标题锚点点击，彻底屏蔽主题原生的 block:"center" 跳转与 URL 改写
  document.addEventListener("click", function (event) {
    var link = event.target.closest(
      '#sidebar .sidebar-toc-wrapper a[href^="#"], #mobile-nav .sidebar-toc-wrapper a[href^="#"], .article-entry a.header-anchor[href^="#"]'
    );
    if (!link) return;

    var hash = link.getAttribute("href");
    var id = decodeHash(hash);
    if (!id) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    // 若在移动端抽屉目录内点击，先收起抽屉
    if (link.closest("#mobile-nav") && document.body.classList.contains("mobile-nav-on")) {
      document.body.classList.remove("mobile-nav-on");
      var mask = document.getElementById("mask");
      if (mask) mask.classList.add("hide");
    }

    scrollToHeadingById(id, true);
  }, true);

  // 若用户通过外链自带 #hash 进入页面，做一次精准定位后不污染历史栈
  function handleInitialHash() {
    if (!window.location.hash) return;
    var id = decodeHash(window.location.hash);
    if (id && document.getElementById(id)) {
      setTimeout(function () { scrollToHeadingById(id, false); }, 100);
    }
  }

  /* ---------- 5. 站内链接悬停/触碰预取（显著消除切页延迟） ---------- */
  var prefetched = new Set();
  function prefetchUrl(href) {
    if (!href || prefetched.has(href)) return;
    try {
      var u = new URL(href, window.location.origin);
      if (u.origin !== window.location.origin) return;
      if (u.pathname === window.location.pathname) return;
      // 跳过独立大体积速学静态页与 PDF，避免浪费流量
      if (/\/pages\/|\.pdf$/i.test(u.pathname)) return;
      prefetched.add(href);
      var l = document.createElement("link");
      l.rel = "prefetch";
      l.as = "document";
      l.href = u.href;
      document.head.appendChild(l);
    } catch (_) {}
  }

  function onLinkIntent(e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    if (a.target === "_blank") return;
    var raw = a.getAttribute("href");
    if (!raw || raw.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
    prefetchUrl(a.href);
  }
  document.addEventListener("mouseover", onLinkIntent, { passive: true });
  document.addEventListener("touchstart", onLinkIntent, { passive: true });
  document.addEventListener("focusin", onLinkIntent, { passive: true });

  // 空闲时顺手预取顶部导航的三个核心入口（首页 / 归档 / 关于）
  function prefetchCoreNav() {
    document.querySelectorAll("#main-nav a[href]").forEach(function (a) {
      prefetchUrl(a.href);
    });
  }

  /* ---------- 6. 图片兜底加载与初始化 ---------- */
  function hydrateLazyImgs() {
    document.querySelectorAll("img[data-src]:not([src])").forEach(function (img) {
      img.src = img.getAttribute("data-src");
      img.classList.add("lazyloaded");
    });
  }

  function initAll() {
    hydrateLazyImgs();
    showTocOnly();
    computeActiveHeading();
    setTimeout(computeActiveHeading, 180);
    handleInitialHash();
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(prefetchCoreNav, { timeout: 1200 });
    } else {
      setTimeout(prefetchCoreNav, 400);
    }
  }

  window.addEventListener("scroll", scheduleSpy, { passive: true });
  window.addEventListener("resize", scheduleSpy, { passive: true });
  document.addEventListener("rana:math-rendered", scheduleSpy);
  document.addEventListener("pjax:complete", initAll);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll, { once: true });
  } else {
    initAll();
  }
})();
