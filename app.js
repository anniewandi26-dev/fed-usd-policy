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
    preset: "now",
    simTouched: false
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

  function monthLabel(ym, lang) {
    const month = Number(String(ym).slice(5, 7));
    const en = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return lang === "en" ? en[month] : month + "月";
  }

  function rateText(value) {
    return Number(value).toFixed(2);
  }

  function fundsAction(live, lang) {
    const month = Number(String(live.fundsChangeDate).slice(5, 7));
    const day = Number(String(live.fundsChangeDate).slice(8, 10));
    if (live.fundsChange === "up") return lang === "en" ? ("Raised on " + monthLabel(live.fundsChangeDate, "en") + " " + day) : (month + "月" + day + "日上调");
    if (live.fundsChange === "down") return lang === "en" ? ("Lowered on " + monthLabel(live.fundsChangeDate, "en") + " " + day) : (month + "月" + day + "日下调");
    return lang === "en" ? "Target range unchanged" : "目标区间维持不变";
  }

  function nearDollarHigh(live) {
    return Number(live.dxy) >= Number(live.dxyHigh21m) * 0.995;
  }

  function refreshLiveCopy(live) {
    const snap = data.snapshot;
    const mid = (Number(live.fundsLow) + Number(live.fundsHigh)) / 2;
    const balance = Math.round(Number(live.balanceSheetT) * 100) / 100;
    const other = Math.max(0, Number(live.balanceSheetT) - Number(live.treasuriesT) - Number(live.mbsT));
    const tsyShare = Number(live.balanceSheetT) ? (Number(live.treasuriesT) / Number(live.balanceSheetT)) * 100 : 0;
    const mbsShare = Number(live.balanceSheetT) ? (Number(live.mbsT) / Number(live.balanceSheetT)) * 100 : 0;
    const otherShare = Math.max(0, 100 - tsyShare - mbsShare);
    const gap = (Number(live.pce) - 2).toFixed(1);
    const nextStart = live.nextFomcStart;
    const nextEnd = live.nextFomcEnd;
    const nextZh = Number(nextStart.slice(5, 7)) + "月" + Number(nextStart.slice(8, 10)) + "–" + Number(nextEnd.slice(8, 10)) + "日";
    const nextEn = monthLabel(nextStart, "en") + " " + Number(nextStart.slice(8, 10)) + "–" + Number(nextEnd.slice(8, 10));
    const dollarZh = nearDollarHigh(live) ? "接近21个月高位" : ("最新报价 · " + live.dxyDate);
    const dollarEn = nearDollarHigh(live) ? "Near a 21-month high" : ("Latest quote · " + live.dxyDate);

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

    ["zh", "en"].forEach((lang) => {
      const copy = data[lang];
      const zh = lang === "zh";
      copy.heroKicker = zh ? ("政策数据 · " + live.asOf) : ("POLICY DATA · " + live.asOf);
      copy.heroHeading = zh
        ? ("利率区间 " + rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%，美元指数 " + Number(live.dxy).toFixed(2))
        : ("Funds range " + rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%, dollar index " + Number(live.dxy).toFixed(2));
      copy.snapshotNote = zh
        ? ("首页指标读取最新公开数据。利率截至 " + live.fundsDate + "；PCE 为 " + monthLabel(live.pceMonth, "zh") + "同比；失业率为 " + monthLabel(live.unemploymentMonth, "zh") + "；美元指数为 " + live.dxyDate + " 报价；10年期美债为 " + live.ust10yDate + " 收盘；资产负债表为 " + live.balanceDate + " H.4.1。深读文章仍按写作当日的新闻背景展开。本页用于学习，不构成投资建议。")
        : ("Dashboard figures use the latest published snapshot. Rates as of " + live.fundsDate + "; PCE is " + monthLabel(live.pceMonth, "en") + " year-over-year; unemployment is " + monthLabel(live.unemploymentMonth, "en") + "; the dollar index is the " + live.dxyDate + " quote; the 10-year yield is the " + live.ust10yDate + " close; the balance sheet is the " + live.balanceDate + " H.4.1. Deep reads stay tied to the news backdrop of the day they were written. This page is for learning, not investment advice.");
      copy.macros = [
        { label: zh ? "联邦基金利率" : "Fed funds target", value: rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%", sub: fundsAction(live, lang), tone: "gold" },
        { label: zh ? "PCE 通胀" : "PCE inflation", value: Number(live.pce).toFixed(1) + "%", sub: zh ? (monthLabel(live.pceMonth, "zh") + "同比 · 核心 " + Number(live.corePce).toFixed(1) + "%") : (monthLabel(live.pceMonth, "en") + " y/y · core " + Number(live.corePce).toFixed(1) + "%"), tone: "red" },
        { label: zh ? "失业率" : "Unemployment", value: Number(live.unemployment).toFixed(1) + "%", sub: zh ? (monthLabel(live.unemploymentMonth, "zh") + " · 最新公布") : (monthLabel(live.unemploymentMonth, "en") + " · latest release"), tone: "green" },
        { label: zh ? "美元指数 DXY" : "Dollar index DXY", value: Number(live.dxy).toFixed(2), sub: zh ? dollarZh : dollarEn, tone: "gold" },
        { label: zh ? "10年期美债" : "10-year Treasury", value: Number(live.ust10y).toFixed(2) + "%", sub: zh ? (live.ust10yDate + " 收盘") : (live.ust10yDate + " close"), tone: "gold" },
        { label: zh ? "资产负债表" : "Balance sheet", value: (zh ? "" : "$") + Number(live.balanceSheetT).toFixed(3) + "T", sub: zh ? (live.balanceDate + " H.4.1") : ("H.4.1 on " + live.balanceDate), tone: "muted" }
      ];
      copy.ticker = zh
        ? ["联邦基金 " + rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%", "IORB " + rateText(live.iorb) + "%", "PCE " + Number(live.pce).toFixed(1) + "%", "核心 PCE " + Number(live.corePce).toFixed(1) + "%", "失业率 " + Number(live.unemployment).toFixed(1) + "%", "DXY " + Number(live.dxy).toFixed(2), "10年期 " + Number(live.ust10y).toFixed(2) + "%", "资产负债表 " + Number(live.balanceSheetT).toFixed(3) + "万亿", "下次 FOMC " + nextZh]
        : ["Fed funds " + rateText(live.fundsLow) + "–" + rateText(live.fundsHigh) + "%", "IORB " + rateText(live.iorb) + "%", "PCE " + Number(live.pce).toFixed(1) + "%", "Core PCE " + Number(live.corePce).toFixed(1) + "%", "Unemployment " + Number(live.unemployment).toFixed(1) + "%", "DXY " + Number(live.dxy).toFixed(2), "10-year " + Number(live.ust10y).toFixed(2) + "%", "Balance sheet $" + Number(live.balanceSheetT).toFixed(3) + "T", "Next FOMC " + nextEn];
      copy.mandateBars = [
        { label: zh ? "PCE 同比" : "PCE y/y", value: Number(live.pce), max: Math.max(5, Math.ceil(Number(live.pce) + 0.5)), target: 2, tone: "red", note: zh ? ("高于 2% 目标 " + gap + " 个百分点") : (gap + " points above the 2% goal") },
        { label: zh ? "核心 PCE" : "Core PCE", value: Number(live.corePce), max: Math.max(5, Math.ceil(Number(live.corePce) + 0.5)), target: 2, tone: "gold", note: zh ? "仍明显高于目标" : "Still well above target" },
        { label: zh ? "失业率" : "Unemployment", value: Number(live.unemployment), max: 8, target: null, tone: "green", note: zh ? "没有单一法定目标，只作对照" : "No legal numeric goal; shown only as a contrast" }
      ];
      if (Number(live.pce) <= 2) copy.mandateBars[0].note = zh ? "已回到 2% 目标附近或下方" : "At or below the 2% goal";
      if (Number(live.corePce) <= 2.2) copy.mandateBars[1].note = zh ? "已接近 2% 目标" : "Close to the 2% goal";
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
      copy.holdingsTitle = zh ? (Number(live.balanceSheetT).toFixed(3) + " 万亿主要装了什么") : ("What sits inside $" + Number(live.balanceSheetT).toFixed(3) + " trillion");
      copy.holdingsDesc = zh ? (live.balanceDate + " H.4.1：国债和机构按揭支持证券仍是资产负债表的主体。") : ("The " + live.balanceDate + " H.4.1 still shows Treasuries and agency mortgage-backed securities as the bulk of the portfolio.");
      copy.holdings = [
        { label: copy.holdings[0].label, value: zh ? (Number(live.treasuriesT).toFixed(2) + " 万亿") : ("$" + Number(live.treasuriesT).toFixed(2) + " trillion"), share: Number(tsyShare.toFixed(1)) },
        { label: copy.holdings[1].label, value: zh ? (Number(live.mbsT).toFixed(2) + " 万亿") : ("$" + Number(live.mbsT).toFixed(2) + " trillion"), share: Number(mbsShare.toFixed(1)) },
        { label: copy.holdings[2].label, value: zh ? ("约 " + other.toFixed(2) + " 万亿") : ("About $" + other.toFixed(2) + " trillion"), share: Number(otherShare.toFixed(1)) }
      ];
      copy.toolsRows = [
        [copy.toolsRows[0][0], rateText(live.fundsLow) + "% – " + rateText(live.fundsHigh) + "%"],
        [copy.toolsRows[1][0], rateText(live.iorb) + "%"],
        [copy.toolsRows[2][0], rateText(live.onRrp) + "%"],
        [copy.toolsRows[3][0], rateText(live.srf) + "%"],
        [copy.toolsRows[4][0], rateText(live.primaryCredit) + "%"],
        [zh ? ("资产负债表（" + live.balanceDate + "）") : ("Balance sheet (" + live.balanceDate + ")"), zh ? (Number(live.balanceSheetT).toFixed(3) + " 万亿美元") : ("$" + Number(live.balanceSheetT).toFixed(3) + " trillion")]
      ];
      copy.sources = zh
        ? "首页数字来自最新公开快照，来源包括纽约联储、FRED、BEA、BLS、美联储 H.4.1、美国财政部收益率曲线，以及美元指数公开报价。深读文章保留写作当日的背景。"
        : "Dashboard figures come from the latest published snapshot: the New York Fed, FRED, BEA, BLS, the Fed H.4.1, the U.S. Treasury yield curve, and a public dollar-index quote. Deep reads keep the backdrop of the day they were written.";
    });
  }

  function applyLive(live) {
    if (!live || live.fundsLow == null || live.pce == null || live.dxy == null || live.ust10y == null || live.balanceSheetT == null) return;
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

  function bindEvents() {
    $("langBtn").addEventListener("click", () => {
      state.lang = state.lang === "zh" ? "en" : "zh";
      localStorage.setItem("fedLang", state.lang);
      applyCopy();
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
  loadLive();
  updateProgress();
})();
