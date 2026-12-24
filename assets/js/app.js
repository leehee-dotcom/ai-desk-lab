/*!
 * 데스크 AI 랩 — app.js
 * config.js의 DESK_AI_LAB 데이터로 카드·필터·정렬·비교표를 그립니다.
 * (외부 라이브러리 없음, ES5 문법 위주로 작성해 구형 브라우저에서도 동작)
 */
(function () {
  "use strict";

  var CONFIG = window.DESK_AI_LAB;
  if (!CONFIG || !Array.isArray(CONFIG.products)) return;

  var state = {
    category: "all",
    noSubOnly: false,
    query: "",
    sort: "recommended"
  };

  var els = {
    chips: document.getElementById("categoryChips"),
    toggle: document.getElementById("noSubToggle"),
    search: document.getElementById("searchInput"),
    sort: document.getElementById("sortSelect"),
    grid: document.getElementById("products"),
    count: document.getElementById("resultCount"),
    empty: document.getElementById("emptyState"),
    reset: document.getElementById("resetFilters"),
    tableBody: document.getElementById("compareTableBody"),
    disclosure: document.getElementById("disclosure"),
    updated: document.getElementById("updatedDate"),
    repo: document.getElementById("repoLink")
  };

  var products = CONFIG.products;
  var categories = CONFIG.categories || [{ id: "all", label: "전체" }];

  /* ---------- 유틸 ---------- */

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function koreanDotClass(rank) {
    if (rank <= 1) return "dot-ok";
    if (rank <= 3) return "dot-warn";
    return "dot-off";
  }

  function matchesQuery(p, query) {
    if (!query) return true;
    var hay = normalize(
      [
        p.name,
        p.nameEn,
        p.categoryLabel,
        p.summary,
        p.forWho,
        p.korean,
        p.subscription,
        p.price,
        (p.tags || []).join(" "),
        (p.keywords || []).join(" ")
      ].join(" ")
    );
    var tokens = query.split(" ").filter(Boolean);
    for (var i = 0; i < tokens.length; i++) {
      if (hay.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function matchesExceptCategory(p) {
    if (state.noSubOnly && !p.noSubscription) return false;
    if (!matchesQuery(p, state.query)) return false;
    return true;
  }

  function matches(p) {
    if (state.category !== "all" && p.category !== state.category) return false;
    return matchesExceptCategory(p);
  }

  function sortList(list) {
    var arr = list.slice();
    if (state.sort === "price") {
      arr.sort(function (a, b) {
        return a.priceRankKrw - b.priceRankKrw;
      });
    } else if (state.sort === "korean") {
      arr.sort(function (a, b) {
        return a.koreanRank - b.koreanRank || a.recommendRank - b.recommendRank;
      });
    } else {
      arr.sort(function (a, b) {
        return a.recommendRank - b.recommendRank;
      });
    }
    return arr;
  }

  /* ---------- 카테고리 칩 ---------- */

  function buildChips() {
    els.chips.innerHTML = "";
    categories.forEach(function (cat) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("data-category", cat.id);
      btn.setAttribute("aria-pressed", String(state.category === cat.id));

      var label = document.createElement("span");
      label.textContent = cat.label;
      var count = document.createElement("span");
      count.className = "chip-count";
      count.setAttribute("data-count-for", cat.id);

      btn.appendChild(label);
      btn.appendChild(count);
      btn.addEventListener("click", function () {
        state.category = cat.id;
        render();
      });
      els.chips.appendChild(btn);
    });
  }

  function updateChips() {
    var base = products.filter(matchesExceptCategory);
    var counts = {};
    counts.all = base.length;
    base.forEach(function (p) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    var buttons = els.chips.querySelectorAll(".chip");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      var id = btn.getAttribute("data-category");
      btn.setAttribute("aria-pressed", String(state.category === id));
      var cnt = btn.querySelector("[data-count-for]");
      if (cnt) cnt.textContent = String(counts[id] || 0);
    }
  }

  /* ---------- 카드 ---------- */

  function cardHTML(p, index) {
    var tags = (p.tags || [])
      .map(function (t) {
        return "<li>" + esc(t) + "</li>";
      })
      .join("");

    return (
      '<div class="thumb-wrap">' +
      '<img class="thumb" src="' +
      esc(p.image) +
      '" alt="' +
      esc(p.imageAlt) +
      '" width="1600" height="1000" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
      '<span class="badge"><span class="badge-dot cat-' +
      esc(p.category) +
      '"></span>' +
      esc(p.categoryLabel) +
      "</span>" +
      "</div>" +
      (p.imageSource
        ? '<p class="thumb-credit">이미지 출처: ' +
          (p.imageSourceUrl
            ? '<a href="' +
              esc(p.imageSourceUrl) +
              '" target="_blank" rel="noopener nofollow">' +
              esc(p.imageSource) +
              "</a>"
            : esc(p.imageSource)) +
          "</p>"
        : "") +
      '<div class="card-body">' +
      '<div class="card-head">' +
      '<h3 class="card-title">' +
      esc(p.name) +
      "</h3>" +
      '<p class="card-en">' +
      esc(p.nameEn) +
      "</p>" +
      "</div>" +
      '<p class="card-desc">' +
      esc(p.summary) +
      "</p>" +
      '<ul class="tags" aria-label="특징">' +
      tags +
      "</ul>" +
      '<dl class="specs">' +
      '<div class="spec"><dt>한국어 지원</dt><dd><span class="dot ' +
      koreanDotClass(p.koreanRank) +
      '"></span>' +
      esc(p.korean) +
      "</dd></div>" +
      '<div class="spec"><dt>구독료</dt><dd><span class="dot ' +
      (p.noSubscription ? "dot-ok" : "dot-warn") +
      '"></span>' +
      esc(p.subscription) +
      "</dd></div>" +
      '<div class="spec"><dt>참고가</dt><dd><strong>' +
      esc(p.price) +
      "</strong><small>" +
      esc(p.priceNote) +
      "</small></dd></div>" +
      "</dl>" +
      '<p class="for-who"><strong>이런 분께 추천</strong>' +
      esc(p.forWho) +
      "</p>" +
      '<div class="actions">' +
      '<a class="btn btn-primary" href="' +
      esc(p.coupangUrl) +
      '" target="_blank" rel="noopener sponsored nofollow" aria-label="' +
      esc(p.name) +
      ' 쿠팡 검색 (새 창)">쿠팡<span class="arrow" aria-hidden="true">↗</span></a>' +
      '<a class="btn" href="' +
      esc(p.aliUrl) +
      '" target="_blank" rel="noopener sponsored nofollow" aria-label="' +
      esc(p.name) +
      ' 알리 검색 (새 창)">알리<span class="arrow" aria-hidden="true">↗</span></a>' +
      '<a class="btn" href="' +
      esc(p.officialUrl) +
      '" target="_blank" rel="noopener nofollow" aria-label="' +
      esc(p.name) +
      " " +
      esc(p.officialLabel || "공식몰") +
      ' (새 창)">' +
      esc(p.officialLabel || "공식몰") +
      '<span class="arrow" aria-hidden="true">↗</span></a>' +
      "</div>" +
      "</div>"
    );
  }

  function renderCards(list) {
    var html = "";
    for (var i = 0; i < list.length; i++) {
      html += '<article class="card" data-id="' + esc(list[i].id) + '">' + cardHTML(list[i], i) + "</article>";
    }
    els.grid.innerHTML = html;
  }

  /* ---------- 비교표 ---------- */

  function renderTable() {
    var rows = "";
    products.forEach(function (p) {
      var subPill = p.noSubscription
        ? '<span class="pill pill-no">구독 없음</span>'
        : '<span class="pill pill-yes">무료 한도 있음</span>';
      rows +=
        "<tr>" +
        '<th scope="row" class="col-name"><span class="t-name">' +
        esc(p.name) +
        '</span><span class="t-en">' +
        esc(p.nameEn) +
        "</span></th>" +
        '<td><span class="t-cat"><span class="badge-dot cat-' +
        esc(p.category) +
        '"></span>' +
        esc(p.categoryLabel) +
        "</span></td>" +
        "<td>" +
        esc(p.korean) +
        "</td>" +
        "<td>" +
        subPill +
        '<span class="pill-text">' +
        esc(p.subscriptionShort || p.subscription) +
        "</span></td>" +
        '<td class="t-price"><strong>' +
        esc(p.price) +
        "</strong><small>" +
        esc(p.priceNote) +
        "</small></td>" +
        "<td>" +
        esc(p.forWho) +
        "</td>" +
        "</tr>";
    });
    els.tableBody.innerHTML = rows;
  }

  /* ---------- 전체 렌더 ---------- */

  function renderCount(shown) {
    var total = products.length;
    var text =
      total +
      "종 중 " +
      shown +
      "종 표시 중 · 가격은 2026년 12월 기준 참고가이며 변동될 수 있어요";
    els.count.textContent = text;
  }

  function render() {
    var list = sortList(products.filter(matches));
    renderCards(list);
    updateChips();
    renderCount(list.length);
    els.empty.hidden = list.length !== 0;
    els.grid.hidden = list.length === 0;
  }

  /* ---------- 이벤트 ---------- */

  function resetAll() {
    state.category = "all";
    state.noSubOnly = false;
    state.query = "";
    state.sort = "recommended";
    els.toggle.checked = false;
    els.search.value = "";
    els.sort.value = "recommended";
    render();
  }

  var searchTimer = null;
  els.search.addEventListener("input", function () {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = normalize(els.search.value);
      render();
    }, 120);
  });

  els.toggle.addEventListener("change", function () {
    state.noSubOnly = els.toggle.checked;
    render();
  });

  els.sort.addEventListener("change", function () {
    state.sort = els.sort.value;
    render();
  });

  els.reset.addEventListener("click", resetAll);

  /* ---------- 초기화 ---------- */

  function init() {
    if (els.disclosure && CONFIG.site && CONFIG.site.disclosure) {
      els.disclosure.textContent = CONFIG.site.disclosure;
    }
    if (els.updated && CONFIG.site && CONFIG.site.updated) {
      els.updated.textContent = CONFIG.site.updated;
    }
    if (els.repo && CONFIG.site && CONFIG.site.repoUrl) {
      els.repo.href = CONFIG.site.repoUrl;
    }
    buildChips();
    renderTable();
    render();
  }

  init();
})();
