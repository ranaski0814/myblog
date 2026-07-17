(function () {
  function showTocOnly() {
    var sidebar = document.getElementById('sidebar');
    if (!sidebar || !sidebar.querySelector('.sidebar-toc-sidebar')) return;
    sidebar.querySelectorAll('.sidebar-common-sidebar, .sidebar-btn-wrapper').forEach(function (el) {
      el.style.display = 'none';
    });
    sidebar.querySelectorAll('.sidebar-toc-sidebar').forEach(function (el) {
      el.classList.remove('hidden');
      el.style.display = 'flex';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showTocOnly);
  } else {
    showTocOnly();
  }
  document.addEventListener('pjax:complete', showTocOnly);
})();


/* Fix Reimu TOC / heading anchor jump:
   - do not horizontally center article content
   - put target heading near the top instead of the middle
*/
(function () {
  var OFFSET = 55; // 数字越大，小标题离页面顶部越远；数字越小，越靠上

  function decodeHash(hash) {
    if (!hash || hash === "#") return "";
    var id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch (e) {}
    return id;
  }

  function scrollToHeading(hash, updateUrl) {
    var id = decodeHash(hash);
    if (!id) return;

    var target = document.getElementById(id);
    if (!target) return;

    var top = target.getBoundingClientRect().top + window.pageYOffset - OFFSET;

    window.scrollTo({
      top: Math.max(top, 0),
      left: 0,
      behavior: "smooth"
    });

    // 更新地址栏里的 #xxx，但不触发浏览器默认跳转
    if (updateUrl && window.history && window.history.pushState) {
      history.pushState(null, "", hash);
    }
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest(
        '#sidebar .sidebar-toc-wrapper a[href^="#"], .article-entry .header-anchor[href^="#"]'
      );

      if (!link) return;

      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      event.preventDefault();
      event.stopImmediatePropagation();

      scrollToHeading(hash, true);
    },
    true
  );

  // 如果直接打开带 # 的链接，也修正跳转位置
  window.addEventListener("load", function () {
    if (window.location.hash) {
      setTimeout(function () {
        scrollToHeading(window.location.hash, false);
      }, 120);
    }
  });

  document.addEventListener("pjax:complete", function () {
    if (window.location.hash) {
      setTimeout(function () {
        scrollToHeading(window.location.hash, false);
      }, 120);
    }
  });
})();

/* 
 * 终极修复版：同步阅读位置与左侧目录高亮 (Scroll Spy)
 * 解决短小节跳跃、提前半页切换，以及防御主题原生脚本的干扰
 */
(function() {
  // 【核心修改1】阈值必须和 CSS 中的 OFFSET (55px) 高度匹配！
  // 设置为 65，意味着标题滚动到距离顶部 65px 以内时，才会切换目录。
  // 这样严格保证了只有真正贴近顶部的标题才会被判定为“当前阅读”。
  var THRESHOLD = 65; 
  
  var scrollSpyTimeout = null;
  var clickedTargetId = null; // 记录当前点击的 ID，用于强制锁定
  var tocLinks = document.querySelectorAll('#sidebar .sidebar-toc-wrapper a');

  function decodeHash(hash) {
    if (!hash || hash === "#") return "";
    var id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    return id;
  }

  // 统一更新样式的公共函数
  function updateStyles(activeId) {
    if (!activeId) return;
    tocLinks.forEach(function(link) {
      var hrefId = decodeHash(link.getAttribute('href'));
      var li = link.parentElement;
      if (hrefId === activeId) {
        li.classList.add('active', 'current');
      } else {
        li.classList.remove('active', 'current');
      }
    });
  }

  // 1. 拦截点击事件，开启强力状态锁
  tocLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var hash = this.getAttribute('href');
      clickedTargetId = decodeHash(hash);
      
      // 立即更新样式
      updateStyles(clickedTargetId);

      // 【核心修改2】强力锁定机制：
      // 每 50ms 强制重写一次样式，持续覆盖主题自带脚本在滚动期间的乱切行为
      var lockInterval = setInterval(function() {
        updateStyles(clickedTargetId);
      }, 50);

      // 900ms 后（确保 CSS 平滑滚动彻底结束），解除锁定并清理定时器
      clearTimeout(scrollSpyTimeout);
      scrollSpyTimeout = setTimeout(function() {
        clearInterval(lockInterval);
        clickedTargetId = null;
        updateActiveHeading(); // 滚动结束后主动校准一次最新位置
      }, 900);
    });
  });

  // 2. 核心：计算当前应该高亮哪个标题
  function updateActiveHeading() {
    // 如果处于点击滚动锁定状态，强制跳过计算，保护锁定的目标
    if (clickedTargetId) return; 

    var headings = Array.from(document.querySelectorAll('.article-entry h1, .article-entry h2, .article-entry h3, .article-entry h4, .article-entry h5, .article-entry h6'));
    if (!headings.length || !tocLinks.length) return;

    var activeHeading = headings[0];
    
    // 从上往下遍历，寻找最后一个顶在屏幕上方的标题
    for (var i = 0; i < headings.length; i++) {
      var rect = headings[i].getBoundingClientRect();
      if (rect.top <= THRESHOLD) {
        activeHeading = headings[i];
      } else {
        break; 
      }
    }

    var activeId = activeHeading.getAttribute('id');
    updateStyles(activeId);
  }

  // 监听滚动与页面加载
  window.addEventListener('scroll', updateActiveHeading, { passive: true });
  window.addEventListener('load', updateActiveHeading);
  document.addEventListener('pjax:complete', updateActiveHeading);
})();