(function () {
  const data = window.FED_DATA;
  const state = {
    lang: "en",
    energyNode: "core",
    energyPulse: 64,
    expanded: new Set(),
    openPath: 0,
    openYear: "2026",
    checks: new Set(),
    quizPicks: {},
    quizRevealed: false,
    preset: "now",
    simTouched: false,
    live: null
  };

  const $ = (id) => document.getElementById(id);
  const t = () => (window.FED_LOCALES && window.FED_LOCALES[state.lang]) || data[state.lang] || data.en;

  function fmt(template, map) {
    return String(template || "").replace(/\{(\w+)\}/g, (_, key) => (map[key] == null ? "" : map[key]));
  }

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

  function renderEnergy() {
    const copy = t();
    if (!$("energyNodes") || !copy.energyNodes) return;
    $("energyTag").textContent = copy.energyTag;
    $("energyTitle").textContent = copy.energyTitle;
    $("energyDesc").textContent = copy.energyDesc;
    $("energyNetLabel").textContent = copy.energyNetLabel;
    $("energyNetState").textContent = state.energyPulse >= 50 ? copy.energyNetOnline : copy.energyNetSync;
    $("energyNodeHint").textContent = copy.energyNodeHint;
    $("energyPulseLabel").textContent = copy.energyPulseLabel;
    $("energyPulseVal").textContent = String(state.energyPulse);
    $("energyPulse").value = String(state.energyPulse);
    $("energyStats").innerHTML = copy.energyStats.map((item) => (
      '<article class="energy-stat"><span>' + item.label + "</span><strong>" + item.value + "</strong></article>"
    )).join("");
    $("energyNodes").innerHTML = copy.energyNodes.map((node) => (
      '<button class="energy-node' + (state.energyNode === node.id ? " is-active" : "") + '" type="button" data-node="' + node.id + '">' +
        '<span class="energy-kicker">' + node.state + "</span>" +
        "<strong>" + node.name + "</strong>" +
        "<em>" + node.load + "</em>" +
      "</button>"
    )).join("");
    const current = copy.energyNodes.find((node) => node.id === state.energyNode) || copy.energyNodes[0];
    $("energyDetail").textContent = current ? current.detail : "";
    document.documentElement.style.setProperty("--energy-pulse", String(state.energyPulse / 100));
  }

  function renderCatalog() {
    const grid = $("catalogGrid");
    if (!grid || !t().catalogCards) return;
    grid.innerHTML = t().catalogCards.map((card) => (
      '<button class="catalog-card" type="button" data-target="' + card.id + '">' +
        '<img src="' + card.img + '" alt="' + card.alt + '" />' +
        '<div class="catalog-copy">' +
          '<span class="catalog-kicker">' + card.kicker + "</span>" +
          '<strong class="catalog-title">' + card.title + "</strong>" +
          '<p class="catalog-body">' + card.body + "</p>" +
        "</div>" +
      "</button>"
    )).join("");
  }

  function renderWatch(id, cards) {
    const grid = $(id);
    if (!grid || !cards) return;
    grid.innerHTML = cards.map((card) => (
      '<article class="watch-card">' +
        '<span class="watch-kicker">' + card.kicker + "</span>" +
        '<strong class="watch-title">' + card.title + "</strong>" +
        '<p class="watch-body">' + card.body + "</p>" +
      "</article>"
    )).join("");
  }

  function renderFx() {
    const list = $("fxList");
    if (!list || !t().fxRows) return;
    list.innerHTML = t().fxRows.map((row) => (
      '<article class="fx-row">' +
        '<span class="fx-pair">' + row.pair + "</span>" +
        '<strong class="fx-value">' + row.value + "</strong>" +
        '<p class="fx-note">' + row.note + "</p>" +
      "</article>"
    )).join("");
  }

  function renderCbanks() {
    const list = $("cbankList");
    if (!list || !t().cbankRows) return;
    list.innerHTML = t().cbankRows.map((row) => (
      '<article class="bank-card">' +
        '<span class="bank-name">' + row.name + "</span>" +
        '<strong class="bank-rate">' + row.rate + "</strong>" +
        '<p class="bank-note">' + row.note + "</p>" +
      "</article>"
    )).join("");
  }

  function renderCommod() {
    const grid = $("commodGrid");
    const imports = $("importList");
    if (grid && t().commodCards) {
      grid.innerHTML = t().commodCards.map((card) => (
        '<article class="commod-card">' +
          '<span class="watch-kicker">' + card.kicker + "</span>" +
          '<strong class="commod-value">' + card.value + "</strong>" +
          '<p class="commod-note">' + card.note + "</p>" +
        "</article>"
      )).join("");
    }
    if (imports && t().importCards) {
      imports.innerHTML = t().importCards.map((card) => (
        '<article class="import-card">' +
          '<span class="watch-kicker">' + card.kicker + "</span>" +
          '<strong class="watch-title">' + card.title + "</strong>" +
          '<p class="import-body">' + card.body + "</p>" +
        "</article>"
      )).join("");
    }
  }

  function renderReserves() {
    const list = $("reserveList");
    if (!list || !t().reserveRows) return;
    list.innerHTML = t().reserveRows.map((row) => (
      '<div class="holding-row reserve-row">' +
        '<div class="holding-top"><span>' + row.label + "</span><strong>" + row.value + "</strong></div>" +
        '<div class="bar-track"><div class="bar-fill gold" style="width:' + row.share + '%"></div></div>' +
      "</div>"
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
      : copy.quizQuestions.length + " " + copy.quizUnit;
  }

  function monthLabel(ym, copy) {
    const month = Number(String(ym).slice(5, 7));
    return (copy.monthsShort && copy.monthsShort[month - 1]) || String(month);
  }

  function monthLong(ym, copy) {
    const month = Number(String(ym).slice(5, 7));
    return (copy.months && copy.months[month - 1]) || monthLabel(ym, copy);
  }

  function shortDate(iso, copy) {
    return fmt(copy.live.dateShort, {
      month: monthLabel(iso, copy),
      day: Number(String(iso).slice(8, 10))
    });
  }

  function fomcRange(live, copy) {
    const start = live.nextFomcStart;
    const end = live.nextFomcEnd;
    if (String(start).slice(5, 7) === String(end).slice(5, 7)) {
      return fmt(copy.live.rangeShort, {
        month: monthLabel(start, copy),
        start: Number(String(start).slice(8, 10)),
        end: Number(String(end).slice(8, 10))
      });
    }
    return shortDate(start, copy) + "–" + shortDate(end, copy);
  }

  function rateText(value) {
    return Number(value).toFixed(2);
  }

  function fundsAction(live, copy) {
    const date = shortDate(live.fundsChangeDate, copy);
    if (live.fundsChange === "up") return fmt(copy.live.raisedOn, { date: date });
    if (live.fundsChange === "down") return fmt(copy.live.loweredOn, { date: date });
    return copy.live.unchanged;
  }

  function nearDollarHigh(live) {
    return Number(live.dxy) >= Number(live.dxyHigh21m) * 0.995;
  }

  function refreshLiveCopy(live) {
    const snap = data.snapshot;
    const copy = t();
    const pack = copy.live;
    if (!pack) return;
    const mid = (Number(live.fundsLow) + Number(live.fundsHigh)) / 2;
    const balance = Math.round(Number(live.balanceSheetT) * 100) / 100;
    const other = Math.max(0, Number(live.balanceSheetT) - Number(live.treasuriesT) - Number(live.mbsT));
    const tsyShare = Number(live.balanceSheetT) ? (Number(live.treasuriesT) / Number(live.balanceSheetT)) * 100 : 0;
    const mbsShare = Number(live.balanceSheetT) ? (Number(live.mbsT) / Number(live.balanceSheetT)) * 100 : 0;
    const otherShare = Math.max(0, 100 - tsyShare - mbsShare);
    const gap = (Number(live.pce) - 2).toFixed(1);
    const bal = Number(live.balanceSheetT).toFixed(3);
    const range = fomcRange(live, copy);

    snap.asOf = live.asOf;
    snap.fundsLow = Number(live.fundsLow);
    snap.fundsHigh = Number(live.fundsHigh);
    snap.iorb = Number(live.iorb);
    snap.onRrp = Number(live.onRrp);
    snap.srf = Number(live.srf);
    snap.primaryCredit = Number(live.primaryCredit);
    snap.pce = Number(live.pce);
    snap.corePce = Number(live.corePce);
    snap.unemployment = Number(live.unemployment);
    snap.dxy = Number(live.dxy);
    snap.ust10y = Number(live.ust10y);
    snap.balanceSheetT = Number(live.balanceSheetT);

    copy.heroKicker = fmt(pack.heroKicker, { asOf: live.asOf });
    copy.heroHeading = fmt(pack.heroHeading, {
      low: rateText(live.fundsLow),
      high: rateText(live.fundsHigh),
      dxy: Number(live.dxy).toFixed(2)
    });
    copy.snapshotNote = fmt(pack.snapshotNote, {
      fundsDate: live.fundsDate,
      pceMonth: monthLong(live.pceMonth, copy),
      jobMonth: monthLong(live.unemploymentMonth, copy),
      dxyDate: live.dxyDate,
      ustDate: live.ust10yDate,
      balanceDate: live.balanceDate
    });
    copy.macros = [
      { label: pack.fundsLabel, value: rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%", sub: fundsAction(live, copy), tone: "gold" },
      { label: pack.pceLabel, value: Number(live.pce).toFixed(1) + "%", sub: fmt(pack.pceSub, { month: monthLabel(live.pceMonth, copy), core: Number(live.corePce).toFixed(1) }), tone: "red" },
      { label: pack.jobLabel, value: Number(live.unemployment).toFixed(1) + "%", sub: fmt(pack.jobSub, { month: monthLabel(live.unemploymentMonth, copy) }), tone: "green" },
      { label: pack.dxyLabel, value: Number(live.dxy).toFixed(2), sub: nearDollarHigh(live) ? pack.dxyHigh : fmt(pack.dxyQuote, { date: live.dxyDate }), tone: "gold" },
      { label: pack.ustLabel, value: Number(live.ust10y).toFixed(2) + "%", sub: fmt(pack.ustSub, { date: live.ust10yDate }), tone: "gold" },
      { label: pack.balLabel, value: fmt(pack.balValue, { value: bal }), sub: fmt(pack.balSub, { date: live.balanceDate }), tone: "muted" }
    ];
    copy.ticker = [
      fmt(pack.tickerFunds, { low: rateText(live.fundsLow), high: rateText(live.fundsHigh) }),
      fmt(pack.tickerIorb, { iorb: rateText(live.iorb) }),
      fmt(pack.tickerPce, { pce: Number(live.pce).toFixed(1) }),
      fmt(pack.tickerCore, { core: Number(live.corePce).toFixed(1) }),
      fmt(pack.tickerJob, { job: Number(live.unemployment).toFixed(1) }),
      fmt(pack.tickerDxy, { dxy: Number(live.dxy).toFixed(2) }),
      fmt(pack.tickerUst, { ust: Number(live.ust10y).toFixed(2) }),
      fmt(pack.tickerBal, { bal: bal }),
      fmt(pack.tickerFomc, { range: range })
    ];
    copy.mandateBars = [
      { label: pack.pceBar, value: Number(live.pce), max: Math.max(5, Math.ceil(Number(live.pce) + 0.5)), target: 2, tone: "red", note: fmt(pack.gapAbove, { gap: gap }) },
      { label: pack.coreBar, value: Number(live.corePce), max: Math.max(5, Math.ceil(Number(live.corePce) + 0.5)), target: 2, tone: "gold", note: pack.coreHigh },
      { label: pack.jobBar, value: Number(live.unemployment), max: 8, target: null, tone: "green", note: pack.jobNote }
    ];
    if (Number(live.pce) <= 2) copy.mandateBars[0].note = pack.gapAt;
    if (Number(live.corePce) <= 2.2) copy.mandateBars[1].note = pack.coreNear;
    copy.simPresets = copy.simPresets.map((preset) => {
      if (preset.id === "now") return { id: "now", label: preset.label, rate: mid, inflation: Number(live.pce), balance: balance };
      if (preset.id === "hike") return { id: "hike", label: preset.label, rate: mid + 0.25, inflation: Number(live.pce), balance: balance };
      if (preset.id === "cool") return { id: "cool", label: preset.label, rate: mid, inflation: 2.4, balance: balance };
      if (preset.id === "ease") return { id: "ease", label: preset.label, rate: Math.max(0.125, mid - 1), inflation: Number(live.pce), balance: 8.2 };
      return preset;
    });
    copy.corridor = [
      { label: copy.corridor[0].label, value: Number(live.srf), role: copy.corridor[0].role },
      { label: copy.corridor[1].label, value: Number(live.fundsHigh), role: copy.corridor[1].role },
      { label: copy.corridor[2].label, value: Number(live.iorb), role: copy.corridor[2].role },
      { label: copy.corridor[3].label, value: Number(live.fundsLow), role: copy.corridor[3].role },
      { label: copy.corridor[4].label, value: Number(live.onRrp), role: copy.corridor[4].role }
    ];
    copy.holdingsTitle = fmt(pack.holdingsTitle, { bal: bal });
    copy.holdingsDesc = fmt(pack.holdingsDesc, { date: live.balanceDate });
    copy.holdings = [
      { label: copy.holdings[0].label, value: fmt(pack.trillion, { value: Number(live.treasuriesT).toFixed(2) }), share: Number(tsyShare.toFixed(1)) },
      { label: copy.holdings[1].label, value: fmt(pack.trillion, { value: Number(live.mbsT).toFixed(2) }), share: Number(mbsShare.toFixed(1)) },
      { label: copy.holdings[2].label, value: fmt(pack.aboutTrillion, { value: other.toFixed(2) }), share: Number(otherShare.toFixed(1)) }
    ];
    copy.toolsRows = [
      [copy.toolsRows[0][0], rateText(live.fundsLow) + "% – " + rateText(live.fundsHigh) + "%"],
      [copy.toolsRows[1][0], rateText(live.iorb) + "%"],
      [copy.toolsRows[2][0], rateText(live.onRrp) + "%"],
      [copy.toolsRows[3][0], rateText(live.srf) + "%"],
      [copy.toolsRows[4][0], rateText(live.primaryCredit) + "%"],
      [fmt(pack.toolsBalLabel, { date: live.balanceDate }), fmt(pack.toolsBalValue, { value: bal })]
    ];
    copy.sources = pack.sources;
  }

  function applyLive(live) {
    if (!live || live.fundsLow == null || live.pce == null || live.dxy == null || live.ust10y == null || live.balanceSheetT == null) return;
    state.live = live;
    refreshLiveCopy(live);
    applyCopy();
    if (!state.simTouched) applyPreset("now");
  }

  function loadLive() {
    fetch("live.json?ts=" + Date.now(), { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("live.json");
        return response.json();
      })
      .then(applyLive)
      .catch(() => {});
  }

  function applyCopy() {
    const copy = t();
    window.FED_I18N.applyDocument(state.lang);
    document.title = copy.pageTitle;
    $("brandBadge").textContent = copy.brandBadge;
    $("brandTitle").textContent = copy.brandTitle;
    $("langBtn").textContent = window.FED_I18N.meta(state.lang).native;
    $("langSheetTitle").textContent = copy.langLabel;
    $("followIpBtn").textContent = copy.followIp;
    $("langSheetClose").textContent = copy.sheetClose;
    renderLangGrid();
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
    $("catalogTag").textContent = copy.catalogTag;
    $("catalogTitle").textContent = copy.catalogTitle;
    $("catalogDesc").textContent = copy.catalogDesc;
    $("worldTag").textContent = copy.worldTag;
    $("worldTitle").textContent = copy.worldTitle;
    $("worldDesc").textContent = copy.worldDesc;
    $("worldImg").alt = copy.worldAlt;
    $("fxTag").textContent = copy.fxTag;
    $("fxTitle").textContent = copy.fxTitle;
    $("fxDesc").textContent = copy.fxDesc;
    $("fxNote").textContent = copy.fxNote;
    $("fxImg").alt = copy.fxAlt;
    $("cbankTag").textContent = copy.cbankTag;
    $("cbankTitle").textContent = copy.cbankTitle;
    $("cbankDesc").textContent = copy.cbankDesc;
    $("cbankNote").textContent = copy.cbankNote;
    $("cbankImgA").alt = copy.cbankAltA;
    $("cbankImgB").alt = copy.cbankAltB;
    $("commodTag").textContent = copy.commodTag;
    $("commodTitle").textContent = copy.commodTitle;
    $("commodDesc").textContent = copy.commodDesc;
    $("commodNote").textContent = copy.commodNote;
    $("commodImgA").alt = copy.commodAltA;
    $("commodImgB").alt = copy.commodAltB;
    $("commodImgC").alt = copy.commodAltC;
    $("flowsTag").textContent = copy.flowsTag;
    $("flowsTitle").textContent = copy.flowsTitle;
    $("flowsDesc").textContent = copy.flowsDesc;
    $("flowsNote").textContent = copy.flowsNote;
    $("flowsImg").alt = copy.flowsAlt;
    $("reserveTag").textContent = copy.reserveTag;
    $("reserveTitle").textContent = copy.reserveTitle;
    $("reserveDesc").textContent = copy.reserveDesc;
    $("datesTag").textContent = copy.datesTag;
    $("datesTitle").textContent = copy.datesTitle;
    $("datesDesc").textContent = copy.datesDesc;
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
    if (window.FED_SAFARI) window.FED_SAFARI.fill(copy);
    $("footerText").textContent = copy.footer;
    $("sourcesLabel").textContent = copy.sourcesLabel;
    $("sourcesText").textContent = copy.sources;
    fillTable($("toolsTable"), copy.toolsRows);
    fillTable($("calendarTable"), copy.calendarRows);
    fillTable($("sepTable"), copy.sepRows);
    if (copy.datesRows) fillTable($("datesTable"), copy.datesRows);
    renderTicker();
    renderMacros();
    renderPills();
    renderDock();
    renderCatalog();
    renderEnergy();
    renderWatch("worldCards", copy.worldCards);
    renderFx();
    renderCbanks();
    renderCommod();
    renderWatch("flowsCards", copy.flowsCards);
    renderReserves();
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

    const baseline = {
      rate: (Number(data.snapshot.fundsLow) + Number(data.snapshot.fundsHigh)) / 2,
      inflation: Number(data.snapshot.pce),
      balance: Math.round(Number(data.snapshot.balanceSheetT) * 100) / 100
    };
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

  function renderLangGrid() {
    $("langGrid").innerHTML = window.FED_I18N.langs.map((item) => (
      '<button class="lang-choice' + (item.code === state.lang ? " is-active" : "") + '" type="button" data-lang="' + item.code + '">' +
        item.native +
      "</button>"
    )).join("");
  }

  function openLang() {
    $("langSheet").classList.add("is-open");
    $("sheetBackdrop").classList.add("is-open");
  }

  function closeLang() {
    $("langSheet").classList.remove("is-open");
    if (!$("glossarySheet").classList.contains("is-open")) {
      $("sheetBackdrop").classList.remove("is-open");
    }
  }

  async function useLang(code) {
    await window.FED_I18N.loadLocale(code);
    state.lang = (window.FED_LOCALES && window.FED_LOCALES[code]) ? code : "en";
    if (state.live) refreshLiveCopy(state.live);
    applyCopy();
  }

  function bindEvents() {
    $("langBtn").addEventListener("click", openLang);
    $("langSheetClose").addEventListener("click", closeLang);
    $("langGrid").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-lang]");
      if (!btn) return;
      useLang(btn.dataset.lang).then(closeLang);
    });
    $("followIpBtn").addEventListener("click", () => {
      window.FED_I18N.detect({}).then((code) => useLang(code)).then(closeLang);
    });

    ["sliderRate", "sliderInflation", "sliderBalance"].forEach((id) => {
      $(id).addEventListener("input", () => {
        state.simTouched = true;
        markCustomPreset();
        updateSimulator();
      });
    });

    $("simPresets").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-preset]");
      if (btn) {
        state.simTouched = true;
        applyPreset(btn.dataset.preset);
      }
    });

    $("chapterPills").addEventListener("click", (event) => {
      const btn = event.target.closest(".pill-btn");
      if (!btn) return;
      setActivePill(btn.dataset.target);
      scrollToId(btn.dataset.target);
    });

    $("energyNodes").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-node]");
      if (!btn) return;
      state.energyNode = btn.dataset.node;
      renderEnergy();
    });
    $("energyPulse").addEventListener("input", () => {
      state.energyPulse = Number($("energyPulse").value);
      renderEnergy();
    });

    $("catalogGrid").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-target]");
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
    $("sheetBackdrop").addEventListener("click", () => {
      closeTerm();
      closeLang();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeTerm();
        closeLang();
      }
    });

    window.addEventListener("scroll", () => {
      updateProgress();
      syncPillOnScroll();
    }, { passive: true });
  }

  function paintBootProgress(value) {
    const safe = Math.max(0, Math.min(100, Math.round(value)));
    $("bootBar").style.width = safe + "%";
    $("bootPercent").textContent = safe + "%";
  }

  function startBootProgress() {
    let value = 0;
    paintBootProgress(0);
    const timer = window.setInterval(() => {
      if (value >= 90) return;
      value += Math.max(1, Math.round((90 - value) * 0.12));
      paintBootProgress(value);
    }, 160);
    return function finishBootProgress() {
      window.clearInterval(timer);
      paintBootProgress(100);
    };
  }

  const finishBootProgress = startBootProgress();

  async function boot() {
    const code = await window.FED_I18N.ready({ allowPass: true, allowQuery: true });
    await useLang(code);
    bindImageFallback($("heroImg"), $("heroFallback"));
    bindEvents();
    loadLive();
    updateProgress();
    finishBootProgress();
    document.documentElement.classList.remove("i18n-pending");
  }

  boot().catch(() => {
    useLang("en").finally(() => {
      bindImageFallback($("heroImg"), $("heroFallback"));
      bindEvents();
      loadLive();
      updateProgress();
      finishBootProgress();
      document.documentElement.classList.remove("i18n-pending");
    });
  });
})();
