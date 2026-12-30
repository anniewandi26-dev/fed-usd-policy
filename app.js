(function () {
  const data = window.FED_DATA;
  const state = {
    lang: localStorage.getItem("fedLang") === "en" ? "en" : "zh",
    expanded: new Set(),
    openPath: 0,
    openYear: "2026",
    checks: new Set(),
    quizPicks: {},
    quizRevealed: false,
    preset: "now"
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

  function renderTicker() {
    const items = t().ticker.concat(t().ticker);
    $("tickerTrack").innerHTML = items.map((item) => (
      '<span class="ticker-item">' + item + "</span>"
    )).join("");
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

  function renderDock() {
    $("bottomDock").innerHTML = t().dock.map((item) => (
      '<button class="dock-btn' + (item.id === "overview" ? " active" : "") + '" type="button" data-target="' + item.id + '">' +
        item.label +
      "</button>"
    )).join("");
  }

  function renderMandate() {
    $("mandateBars").innerHTML = t().mandateBars.map((bar) => {
      const width = Math.max(6, Math.min(100, (bar.value / bar.max) * 100));
      const target = bar.target == null ? "" : '<i class="bar-target" style="left:' + ((bar.target / bar.max) * 100) + '%"></i>';
      return (
        '<div class="mandate-row">' +
          '<div class="mandate-top"><span>' + bar.label + '</span><strong class="' + toneClass(bar.tone) + '">' + bar.value.toFixed(1) + "%</strong></div>" +
          '<div class="bar-track"><div class="bar-fill ' + bar.tone + '" style="width:' + width + '%"></div>' + target + "</div>" +
          '<div class="mandate-note">' + bar.note + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderPresets() {
    $("simPresets").innerHTML = t().simPresets.map((preset) => (
      '<button class="preset-btn' + (state.preset === preset.id ? " active" : "") + '" type="button" data-preset="' + preset.id + '">' +
        preset.label +
      "</button>"
    )).join("");
  }

  function renderCorridor() {
    const rows = t().corridor;
    const max = 5;
    $("corridorList").innerHTML = rows.map((row) => {
      const width = Math.max(8, (row.value / max) * 100);
      return (
        '<div class="corridor-row">' +
          '<div class="corridor-top"><span>' + row.label + '</span><strong class="text-gold">' + row.value.toFixed(2) + "%</strong></div>" +
          '<div class="bar-track"><div class="bar-fill gold" style="width:' + width + '%"></div></div>' +
          '<div class="corridor-role">' + row.role + "</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderHoldings() {
    $("holdingsList").innerHTML = t().holdings.map((row, index) => {
      const tone = index === 0 ? "gold" : index === 1 ? "green" : "muted";
      return (
        '<div class="holding-row">' +
          '<div class="holding-top"><span>' + row.label + "</span><strong>" + row.value + "</strong></div>" +
          '<div class="bar-track"><div class="bar-fill ' + tone + '" style="width:' + row.share + '%"></div></div>' +
          '<div class="holding-note">' + row.share.toFixed(1) + "%</div>" +
        "</div>"
      );
    }).join("");
  }

  function renderPath() {
    $("pathList").innerHTML = t().pathSteps.map((step, index) => (
      '<button class="path-step' + (state.openPath === index ? " is-open" : "") + '" type="button" data-path="' + index + '">' +
        '<div class="path-kicker">0' + (index + 1) + "</div>" +
        '<div class="path-title">' + step.title + "</div>" +
        '<p class="path-body">' + step.body + "</p>" +
      "</button>"
    )).join("");
  }

  function renderTimeline() {
    $("timelineList").innerHTML = t().timeline.map((item) => (
      '<button class="timeline-item' + (state.openYear === item.year ? " is-open" : "") + '" type="button" data-year="' + item.year + '">' +
        '<div class="timeline-year">' + item.year + "</div>" +
        '<div class="timeline-title">' + item.title + "</div>" +
        '<p class="timeline-body">' + item.body + "</p>" +
      "</button>"
    )).join("");
  }

  function renderChecks() {
    $("checkList").innerHTML = t().checks.map((item, index) => (
      '<button class="check-item' + (state.checks.has(index) ? " is-done" : "") + '" type="button" data-check="' + index + '">' +
        '<i class="check-box"></i><span>' + item + "</span>" +
      "</button>"
    )).join("");
  }

  function renderArticles() {
    const copy = t();
    $("articlesList").innerHTML = copy.articles.map((article) => {
      const open = state.expanded.has(article.id);
      return (
        '<article class="article-card" id="' + article.id + '">' +
          '<div class="article-banner">' +
            '<img src="' + article.img + '" alt="' + article.alt + '" />' +
            '<div class="article-num-badge">' + article.num + "</div>" +
          "</div>" +
          '<div class="article-body">' +
            '<div class="article-meta"><span>' + article.kicker + "</span><span>" + article.readTime + "</span></div>" +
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
    $("chairsCarousel").innerHTML = t().chairs.map((chair, index) => (
      '<button class="chair-card" type="button" data-chair="' + index + '">' +
        '<div class="chair-img-box"><img src="' + chair.img + '" alt="' + chair.name + '" /></div>' +
        '<div class="chair-body">' +
          '<div class="chair-name">' + chair.name + "</div>" +
          '<div class="chair-years">' + chair.years + "</div>" +
          '<p class="chair-note">' + chair.note + "</p>" +
        "</div>" +
      "</button>"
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

  function quizScore() {
    const questions = t().quizQuestions;
    return questions.reduce((sum, question, index) => (
      sum + (state.quizPicks[index] === question.answer ? 1 : 0)
    ), 0);
  }

  function renderQuiz() {
    const copy = t();
    $("quizList").innerHTML = copy.quizQuestions.map((question, index) => {
      const picked = state.quizPicks[index];
      const revealed = state.quizRevealed;
      return (
        '<article class="quiz-card' + (revealed ? " is-revealed" : "") + '">' +
          '<div class="quiz-q">' + (index + 1) + ". " + question.q + "</div>" +
          '<div class="quiz-options">' +
            question.options.map((option, optionIndex) => {
              let cls = "quiz-option";
              if (picked === optionIndex) cls += " is-picked";
              if (revealed && optionIndex === question.answer) cls += " is-right";
              if (revealed && picked === optionIndex && picked !== question.answer) cls += " is-wrong";
              return '<button class="' + cls + '" type="button" data-quiz="' + index + '" data-option="' + optionIndex + '">' + option + "</button>";
            }).join("") +
          "</div>" +
          '<p class="quiz-explain">' + question.explain + "</p>" +
        "</article>"
      );
    }).join("");
    $("quizSubmit").textContent = copy.quizSubmit;
    $("quizReset").textContent = copy.quizReset;
    $("quizReset").classList.toggle("hidden", !state.quizRevealed);
    $("quizScoreBadge").textContent = state.quizRevealed
      ? copy.quizScore + " " + quizScore() + "/" + copy.quizQuestions.length
      : copy.quizQuestions.length + (state.lang === "en" ? " Qs" : " 题");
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
    $("mandateTag").textContent = copy.mandateTag;
    $("mandateTitle").textContent = copy.mandateTitle;
    $("mandateDesc").textContent = copy.mandateDesc;
    $("simTag").textContent = copy.simTag;
    $("simTitle").textContent = copy.simTitle;
    $("simDesc").textContent = copy.simDesc;
    $("simScore").textContent = copy.simScoreLabel;
    $("simPresetsLabel").textContent = copy.simPresetsLabel;
    $("sliderRateLabel").textContent = copy.sliderRate;
    $("sliderInflationLabel").textContent = copy.sliderInflation;
    $("sliderBalanceLabel").textContent = copy.sliderBalance;
    $("tankLabel").textContent = copy.tankLabel;
    $("simDisclaimer").textContent = copy.simDisclaimer;
    $("toolsTag").textContent = copy.toolsTag;
    $("toolsTitle").textContent = copy.toolsTitle;
    $("toolsDesc").textContent = copy.toolsDesc;
    $("toolsNote").textContent = copy.toolsNote;
    $("corridorTag").textContent = copy.corridorTag;
    $("corridorTitle").textContent = copy.corridorTitle;
    $("corridorDesc").textContent = copy.corridorDesc;
    $("holdingsTag").textContent = copy.holdingsTag;
    $("holdingsTitle").textContent = copy.holdingsTitle;
    $("holdingsDesc").textContent = copy.holdingsDesc;
    $("calendarTag").textContent = copy.calendarTag;
    $("calendarTitle").textContent = copy.calendarTitle;
    $("calendarDesc").textContent = copy.calendarDesc;
    $("sepTag").textContent = copy.sepTag;
    $("sepTitle").textContent = copy.sepTitle;
    $("sepDesc").textContent = copy.sepDesc;
    $("articlesTag").textContent = copy.articlesTag;
    $("articlesTitle").textContent = copy.articlesTitle;
    $("articlesDesc").textContent = copy.articlesDesc;
    $("pathTag").textContent = copy.pathTag;
    $("pathTitle").textContent = copy.pathTitle;
    $("pathDesc").textContent = copy.pathDesc;
    $("timelineTag").textContent = copy.timelineTag;
    $("timelineTitle").textContent = copy.timelineTitle;
    $("timelineDesc").textContent = copy.timelineDesc;
    $("checkTag").textContent = copy.checkTag;
    $("checkTitle").textContent = copy.checkTitle;
    $("checkDesc").textContent = copy.checkDesc;
    $("chairsTag").textContent = copy.chairsTag;
    $("chairsTitle").textContent = copy.chairsTitle;
    $("chairsDesc").textContent = copy.chairsDesc;
    $("chairsTapHint").textContent = copy.chairsTapHint;
    $("chairsPhotoNote").textContent = copy.chairsPhotoNote;
    $("quizTag").textContent = copy.quizTag;
    $("quizTitle").textContent = copy.quizTitle;
    $("quizDesc").textContent = copy.quizDesc;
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
    renderTicker();
    renderMacros();
    renderPills();
    renderDock();
    renderMandate();
    renderPresets();
    renderCorridor();
    renderHoldings();
    renderPath();
    renderTimeline();
    renderChecks();
    renderArticles();
    renderChairs();
    renderQuiz();
    renderGlossary();
    updateSimulator();
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function applyPreset(id) {
    const preset = t().simPresets.find((item) => item.id === id);
    if (!preset) return;
    state.preset = id;
    $("sliderRate").value = String(preset.rate);
    $("sliderInflation").value = String(preset.inflation);
    $("sliderBalance").value = String(preset.balance);
    renderPresets();
    updateSimulator();
  }

  function markCustomPreset() {
    const rate = Number($("sliderRate").value);
    const inflation = Number($("sliderInflation").value);
    const balance = Number($("sliderBalance").value);
    const match = t().simPresets.find((preset) => (
      Math.abs(preset.rate - rate) < 0.001 &&
      Math.abs(preset.inflation - inflation) < 0.001 &&
      Math.abs(preset.balance - balance) < 0.001
    ));
    state.preset = match ? match.id : "";
    renderPresets();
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

  function openSheet(kicker, title, body) {
    $("sheetKicker").textContent = kicker;
    $("sheetTitle").textContent = title;
    $("sheetBody").textContent = body;
    $("glossarySheet").classList.add("is-open");
    $("sheetBackdrop").classList.add("is-open");
  }

  function openTerm(id) {
    const item = t().glossary.find((entry) => entry.id === id);
    if (!item) return;
    openSheet(t().sheetKicker, item.term, item.body);
  }

  function openChair(index) {
    const chair = t().chairs[index];
    if (!chair) return;
    openSheet(chair.years, chair.name, chair.detail || chair.note);
  }

  function closeTerm() {
    $("glossarySheet").classList.remove("is-open");
    $("sheetBackdrop").classList.remove("is-open");
  }

  function setActivePill(id) {
    document.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 118;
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
      if (el && el.getBoundingClientRect().top <= 150) current = id;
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
      $(id).addEventListener("input", () => {
        markCustomPreset();
        updateSimulator();
      });
    });

    $("simPresets").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-preset]");
      if (btn) applyPreset(btn.dataset.preset);
    });

    $("chapterPills").addEventListener("click", (event) => {
      const btn = event.target.closest(".pill-btn");
      if (!btn) return;
      setActivePill(btn.dataset.target);
      scrollToId(btn.dataset.target);
    });

    $("bottomDock").addEventListener("click", (event) => {
      const btn = event.target.closest(".dock-btn");
      if (!btn) return;
      setActivePill(btn.dataset.target);
      scrollToId(btn.dataset.target);
    });

    $("pathList").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-path]");
      if (!btn) return;
      const index = Number(btn.dataset.path);
      state.openPath = state.openPath === index ? -1 : index;
      renderPath();
    });

    $("timelineList").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-year]");
      if (!btn) return;
      state.openYear = state.openYear === btn.dataset.year ? "" : btn.dataset.year;
      renderTimeline();
    });

    $("checkList").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-check]");
      if (!btn) return;
      const index = Number(btn.dataset.check);
      if (state.checks.has(index)) state.checks.delete(index);
      else state.checks.add(index);
      renderChecks();
    });

    $("articlesList").addEventListener("click", (event) => {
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

    $("chairsCarousel").addEventListener("click", (event) => {
      const card = event.target.closest("[data-chair]");
      if (card) openChair(Number(card.dataset.chair));
    });

    $("quizList").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-quiz]");
      if (!btn || state.quizRevealed) return;
      state.quizPicks[Number(btn.dataset.quiz)] = Number(btn.dataset.option);
      renderQuiz();
    });

    $("quizSubmit").addEventListener("click", () => {
      state.quizRevealed = true;
      renderQuiz();
    });

    $("quizReset").addEventListener("click", () => {
      state.quizPicks = {};
      state.quizRevealed = false;
      renderQuiz();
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
