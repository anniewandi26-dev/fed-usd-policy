(function () {
  const data = window.FED_DATA;
  const state = {
    lang: localStorage.getItem("fedLang") === "en" ? "en" : "zh",
    expanded: new Set()
  };

  const $ = (id) => document.getElementById(id);
  const t = () => data[state.lang];

  function toneClass(tone) {
    if (tone === "green") return "text-green";
    if (tone === "red") return "text-red";
    if (tone === "gold") return "text-gold";
    return "text-muted";
  }

  function fillTable(el, rows) {
    el.innerHTML = rows.map((row) => (
      "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>"
    )).join("");
  }

  function bindImageFallback(img, fallback) {
    if (!img) return;
    const showFallback = () => {
      img.classList.add("hidden");
      if (fallback) fallback.classList.add("is-visible");
    };
    img.addEventListener("error", showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  }

  function renderMacros() {
    $("macroGrid").innerHTML = t().macros.map((item) => (
      '<article class="macro-card">' +
        '<div class="macro-label">' + item.label + "</div>" +
        '<div class="macro-val ' + toneClass(item.tone) + '">' + item.value + "</div>" +
        '<div class="macro-sub text-muted">' + item.sub + "</div>" +
      "</article>"
    )).join("");
  }

  function renderPills() {
    $("chapterPills").innerHTML = t().pills.map((pill, index) => (
      '<button class="pill-btn' + (index === 0 ? " active" : "") + '" type="button" data-target="' + pill.id + '">' +
        pill.label +
      "</button>"
    )).join("");
  }

  function renderArticles() {
    const copy = t();
    $("articles").innerHTML = copy.articles.map((article) => {
      const open = state.expanded.has(article.id);
      return (
        '<article class="article-card" id="' + article.id + '">' +
          '<div class="article-banner">' +
            '<img src="' + article.img + '" alt="' + article.alt + '" />' +
            '<div class="article-num-badge">' + article.num + "</div>" +
          "</div>" +
          '<div class="article-body">' +
            '<h2 class="article-title">' + article.title + "</h2>" +
            '<p class="article-summary">' + article.summary + "</p>" +
            '<div class="article-content' + (open ? "" : " collapsed") + '" data-article="' + article.id + '">' +
              article.html +
              '<div class="key-fact-box">' + article.fact + "</div>" +
            "</div>" +
            '<button class="expand-btn" type="button" data-expand="' + article.id + '">' +
              (open ? copy.collapse : copy.expand) +
            "</button>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderChairs() {
    $("chairsCarousel").innerHTML = t().chairs.map((chair) => (
      '<article class="chair-card">' +
        '<div class="chair-img-box"><img src="' + chair.img + '" alt="' + chair.name + '" /></div>' +
        '<div class="chair-body">' +
          '<div class="chair-name">' + chair.name + "</div>" +
          '<div class="chair-years">' + chair.years + "</div>" +
          '<p class="chair-note">' + chair.note + "</p>" +
        "</div>" +
      "</article>"
    )).join("");
  }

  function renderGlossary() {
    $("glossaryList").innerHTML = t().glossary.map((item) => (
      '<button class="glossary-item" type="button" data-term="' + item.id + '">' +
        "<strong>" + item.term + "</strong>" +
        "<span>" + item.short + "</span>" +
      "</button>"
    )).join("");
  }

  function applyCopy() {
    const copy = t();
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    document.title = copy.pageTitle;
    $("brandBadge").textContent = copy.brandBadge;
    $("brandTitle").textContent = copy.brandTitle;
    $("langBtn").textContent = copy.langBtn;
    $("heroImg").alt = copy.heroAlt;
    $("heroFallbackTag").textContent = copy.heroFallback;
    $("heroKicker").textContent = copy.heroKicker;
    $("heroHeading").textContent = copy.heroHeading;
    $("heroSub").textContent = copy.heroSub;
    $("snapshotNote").textContent = copy.snapshotNote;
    $("simTag").textContent = copy.simTag;
    $("simTitle").textContent = copy.simTitle;
    $("simDesc").textContent = copy.simDesc;
    $("simScore").textContent = copy.simScoreLabel;
    $("sliderRateLabel").textContent = copy.sliderRate;
    $("sliderInflationLabel").textContent = copy.sliderInflation;
    $("sliderBalanceLabel").textContent = copy.sliderBalance;
    $("tankLabel").textContent = copy.tankLabel;
    $("simDisclaimer").textContent = copy.simDisclaimer;
    $("toolsTag").textContent = copy.toolsTag;
    $("toolsTitle").textContent = copy.toolsTitle;
    $("toolsDesc").textContent = copy.toolsDesc;
    $("toolsNote").textContent = copy.toolsNote;
    $("calendarTag").textContent = copy.calendarTag;
    $("calendarTitle").textContent = copy.calendarTitle;
    $("calendarDesc").textContent = copy.calendarDesc;
    $("sepTag").textContent = copy.sepTag;
    $("sepTitle").textContent = copy.sepTitle;
    $("sepDesc").textContent = copy.sepDesc;
    $("chairsTag").textContent = copy.chairsTag;
    $("chairsTitle").textContent = copy.chairsTitle;
    $("chairsDesc").textContent = copy.chairsDesc;
    $("chairsPhotoNote").textContent = copy.chairsPhotoNote;
    $("glossaryTag").textContent = copy.glossaryTag;
    $("glossaryTitle").textContent = copy.glossaryTitle;
    $("glossaryDesc").textContent = copy.glossaryDesc;
    $("sheetKicker").textContent = copy.sheetKicker;
    $("sheetClose").textContent = copy.sheetClose;
    $("footerText").textContent = copy.footer;
    $("sourcesLabel").textContent = copy.sourcesLabel;
    $("sourcesText").textContent = copy.sources;
    fillTable($("toolsTable"), copy.toolsRows);
    fillTable($("calendarTable"), copy.calendarRows);
    fillTable($("sepTable"), copy.sepRows);
    renderMacros();
    renderPills();
    renderArticles();
    renderChairs();
    renderGlossary();
    updateSimulator();
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function updateSimulator() {
    const copy = t();
    const rate = Number($("sliderRate").value);
    const inflation = Number($("sliderInflation").value);
    const balance = Number($("sliderBalance").value);
    const real = rate - inflation;
    const tightness = clamp(28 + real * 14 + (8.9 - balance) * 8, 8, 96);

    $("sliderRateVal").textContent = rate.toFixed(3).replace(/0$/, "") + "%";
    $("sliderInflationVal").textContent = inflation.toFixed(1) + "%";
    $("sliderBalanceVal").textContent = balance.toFixed(2) + "T";
    $("tankFill").style.width = tightness.toFixed(0) + "%";
    $("tankState").textContent = tightness >= 48 ? copy.tankTight : copy.tankLoose;
    $("simReadout").textContent = copy.realRateLabel + " " + real.toFixed(2) + "% · " + copy.tankLabel + " " + tightness.toFixed(0);

    const baseline = { rate: 4.125, inflation: 3.8, balance: 6.76 };
    const dRate = rate - baseline.rate;
    const dInf = inflation - baseline.inflation;
    const dBal = balance - baseline.balance;
    const usdScore = dRate * 1.1 - dInf * 0.35 - dBal * 0.45;
    const ustScore = -dRate * 1.0 + dInf * 0.2 + dBal * 0.25;
    const goldScore = -(rate - inflation - (baseline.rate - baseline.inflation)) * 0.9 + dBal * 0.2;
    const stockScore = -dRate * 0.85 + dBal * 0.4 - dInf * 0.15;
    const houseScore = -dRate * 0.95 + dBal * 0.2;
    const emScore = -usdScore;

    const cards = [
      ["usd", usdScore],
      ["ust", ustScore],
      ["gold", goldScore],
      ["stocks", stockScore],
      ["housing", houseScore],
      ["em", emScore]
    ];

    $("simAssets").innerHTML = cards.map(([key, score]) => {
      const asset = copy.assets[key];
      const dir = score > 0.18 ? "up" : score < -0.18 ? "down" : "flat";
      const mark = dir === "up" ? "▲" : dir === "down" ? "▼" : "■";
      const tone = dir === "up" ? "text-green" : dir === "down" ? "text-red" : "text-muted";
      return (
        '<article class="sim-asset-card">' +
          '<div class="sim-asset-top"><span>' + asset.name + '</span><span class="' + tone + '">' + mark + "</span></div>" +
          '<p class="sim-asset-note">' + asset[dir] + "</p>" +
        "</article>"
      );
    }).join("");
  }

  function openTerm(id) {
    const item = t().glossary.find((entry) => entry.id === id);
    if (!item) return;
    $("sheetTitle").textContent = item.term;
    $("sheetBody").textContent = item.body;
    $("glossarySheet").classList.add("is-open");
    $("sheetBackdrop").classList.add("is-open");
  }

  function closeTerm() {
    $("glossarySheet").classList.remove("is-open");
    $("sheetBackdrop").classList.remove("is-open");
  }

  function setActivePill(id) {
    document.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 108;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    $("progressBar").style.width = pct.toFixed(2) + "%";
  }

  function syncPillOnScroll() {
    const ids = t().pills.map((pill) => pill.id);
    let current = ids[0];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) current = id;
    });
    setActivePill(current);
  }

  function bindEvents() {
    $("langBtn").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      localStorage.setItem("fedLang", state.lang);
      applyCopy();
    });

    ["sliderRate", "sliderInflation", "sliderBalance"].forEach((id) => {
      $(id).addEventListener("input", updateSimulator);
    });

    $("chapterPills").addEventListener("click", (event) => {
      const btn = event.target.closest(".pill-btn");
      if (!btn) return;
      setActivePill(btn.dataset.target);
      scrollToId(btn.dataset.target);
    });

    $("articles").addEventListener("click", (event) => {
      const term = event.target.closest(".glossary-term");
      if (term) {
        openTerm(term.dataset.term);
        return;
      }
      const expand = event.target.closest("[data-expand]");
      if (!expand) return;
      const id = expand.dataset.expand;
      if (state.expanded.has(id)) state.expanded.delete(id);
      else state.expanded.add(id);
      renderArticles();
    });

    $("glossaryList").addEventListener("click", (event) => {
      const item = event.target.closest("[data-term]");
      if (item) openTerm(item.dataset.term);
    });

    $("sheetClose").addEventListener("click", closeTerm);
    $("sheetBackdrop").addEventListener("click", closeTerm);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeTerm();
    });

    window.addEventListener("scroll", () => {
      updateProgress();
      syncPillOnScroll();
    }, { passive: true });
  }

  bindImageFallback($("heroImg"), $("heroFallback"));
  bindEvents();
  applyCopy();
  updateProgress();
})();
