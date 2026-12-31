(function () {
  const $ = (id) => document.getElementById(id);
  const state = { lang: "en", copy: null, busy: false };

  function copy() {
    return state.copy;
  }

  function renderLangGrid() {
    const current = state.lang;
    $("langGrid").innerHTML = window.FED_I18N.langs.map((item) => (
      '<button class="lang-choice' + (item.code === current ? " is-active" : "") + '" type="button" data-lang="' + item.code + '">' +
        item.native +
      "</button>"
    )).join("");
  }

  function applyCopy() {
    const text = copy();
    document.title = text.landingTitle;
    $("brandBadge").textContent = text.landingKicker;
    $("brandTitle").textContent = text.landingTitle;
    $("langBtn").textContent = window.FED_I18N.meta(state.lang).native;
    $("landingKicker").textContent = text.landingKicker;
    $("landingTitle").textContent = text.landingTitle;
    $("landingSlogan").textContent = text.landingSlogan;
    $("landingLead").textContent = text.landingLead;
    $("landingPoint1").textContent = text.landingPoint1;
    $("landingPoint2").textContent = text.landingPoint2;
    $("landingPoint3").textContent = text.landingPoint3;
    $("landingCta").textContent = text.landingCta;
    $("landingNote").textContent = text.landingNote;
    if (window.FED_SAFARI) window.FED_SAFARI.fill(text);
    $("langSheetTitle").textContent = text.langLabel;
    $("followIpBtn").textContent = text.followIp;
    $("langSheetClose").textContent = text.sheetClose;
    renderLangGrid();
  }

  async function useLang(code) {
    const locale = await window.FED_I18N.loadLocale(code);
    state.lang = window.FED_LOCALES[code] ? code : "en";
    state.copy = locale;
    window.FED_I18N.applyDocument(state.lang);
    applyCopy();
  }

  function openLang() {
    $("langSheet").classList.add("is-open");
    $("sheetBackdrop").classList.add("is-open");
  }

  function closeLang() {
    $("langSheet").classList.remove("is-open");
    $("sheetBackdrop").classList.remove("is-open");
  }

  function paintProgress(barId, percentId, value) {
    const safe = Math.max(0, Math.min(100, Math.round(value)));
    $(barId).style.width = safe + "%";
    $(percentId).textContent = safe + "%";
  }

  function startBootProgress() {
    let value = 0;
    paintProgress("bootBar", "bootPercent", 0);
    const timer = window.setInterval(() => {
      if (value >= 90) return;
      value += Math.max(1, Math.round((90 - value) * 0.12));
      paintProgress("bootBar", "bootPercent", value);
    }, 160);
    return function finishBootProgress() {
      window.clearInterval(timer);
      paintProgress("bootBar", "bootPercent", 100);
    };
  }

  function enterHome() {
    if (state.busy) return;
    state.busy = true;
    $("enterGate").classList.add("is-open");
    sessionStorage.setItem("fedPassLang", state.lang);
    const started = Date.now();
    paintProgress("enterBar", "enterPercent", 0);
    const timer = window.setInterval(() => {
      const value = Math.min(100, ((Date.now() - started) / 10000) * 100);
      paintProgress("enterBar", "enterPercent", value);
    }, 80);
    window.setTimeout(() => {
      window.clearInterval(timer);
      paintProgress("enterBar", "enterPercent", 100);
      location.href = "home.html";
    }, 10000);
  }

  function bind() {
    $("langBtn").addEventListener("click", openLang);
    $("langSheetClose").addEventListener("click", closeLang);
    $("sheetBackdrop").addEventListener("click", closeLang);
    $("langGrid").addEventListener("click", (event) => {
      const btn = event.target.closest("[data-lang]");
      if (!btn) return;
      useLang(btn.dataset.lang).then(closeLang);
    });
    $("followIpBtn").addEventListener("click", () => {
      window.FED_I18N.detect({}).then((code) => useLang(code)).then(closeLang);
    });
    $("landingCta").addEventListener("click", enterHome);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLang();
    });
  }

  bind();
  const finishBootProgress = startBootProgress();
  window.FED_I18N.ready({}).then((code) => useLang(code)).then(() => {
    finishBootProgress();
    document.documentElement.classList.remove("i18n-pending");
  }).catch(() => {
    useLang("en").finally(() => {
      finishBootProgress();
      document.documentElement.classList.remove("i18n-pending");
    });
  });
})();
