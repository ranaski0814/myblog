(function () {
  "use strict";

  function normalizeTitle(value) {
    var text = String(value || "");
    if (typeof text.normalize === "function") {
      text = text.normalize("NFKC");
    }
    return text.toLocaleLowerCase().replace(/\s+/gu, "");
  }

  function initializeTitleSearch() {
    var root = document.querySelector("[data-rana-search]");
    if (!root || root.dataset.ranaSearchReady === "true") return;

    var input = root.querySelector("#rana-search-input");
    var form = root.querySelector(".rana-search-form");
    var resultList = root.querySelector("#rana-search-results");
    var status = root.querySelector("#rana-search-status");
    var indexElement = root.querySelector("#rana-search-index");
    var clearButton = root.querySelector(".rana-search-clear");

    if (!input || !form || !resultList || !status || !indexElement || !clearButton) return;

    var rawIndex;
    try {
      rawIndex = JSON.parse(indexElement.textContent || "[]");
    } catch (error) {
      status.textContent = "搜索索引读取失败，请重新构建站点。";
      console.error("Rana title search index error:", error);
      return;
    }

    var records = rawIndex
      .filter(function (item) {
        return item && item.title && item.url;
      })
      .map(function (item) {
        return {
          title: String(item.title),
          url: String(item.url),
          external: Boolean(item.external),
          date: String(item.date || ""),
          timestamp: Number(item.timestamp || 0),
          normalizedTitle: normalizeTitle(item.title),
        };
      })
      .sort(function (left, right) {
        if (right.timestamp !== left.timestamp) {
          return right.timestamp - left.timestamp;
        }
        return left.title.localeCompare(right.title, "zh-CN");
      });

    function render() {
      var query = normalizeTitle(input.value);
      resultList.replaceChildren();
      clearButton.hidden = !input.value;
      root.classList.toggle("has-query", Boolean(query));

      if (!query) {
        resultList.hidden = true;
        status.textContent = "";
        return;
      }

      var matches = records.filter(function (item) {
        return item.normalizedTitle.indexOf(query) !== -1;
      });

      status.textContent = matches.length
        ? "找到 " + matches.length + " 篇文章"
        : "没有找到匹配的文章";

      if (!matches.length) {
        resultList.hidden = true;
        return;
      }

      var fragment = document.createDocumentFragment();
      matches.forEach(function (item) {
        var listItem = document.createElement("li");
        listItem.className = "rana-search-result-item";

        var link = document.createElement("a");
        link.className = "rana-search-result-link";
        link.href = item.url;
        if (item.external) {
          link.target = "_blank";
          link.rel = "noopener";
        }

        var title = document.createElement("span");
        title.className = "rana-search-result-title";
        title.textContent = item.title;
        link.appendChild(title);

        if (item.date) {
          var date = document.createElement("time");
          date.className = "rana-search-result-date";
          date.dateTime = item.date;
          date.textContent = item.date;
          link.appendChild(date);
        }

        listItem.appendChild(link);
        fragment.appendChild(listItem);
      });

      resultList.appendChild(fragment);
      resultList.hidden = false;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      render();
    });
    input.addEventListener("input", render);
    form.addEventListener("reset", function () {
      window.setTimeout(function () {
        render();
        input.focus();
      }, 0);
    });

    root.dataset.ranaSearchReady = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeTitleSearch, { once: true });
  } else {
    initializeTitleSearch();
  }

  window.addEventListener("pjax:success", initializeTitleSearch);
})();
