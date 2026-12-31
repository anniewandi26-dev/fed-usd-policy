(function () {
  const LANGS = [
    { code: "zh", native: "简体中文", html: "zh-CN", dir: "ltr" },
    { code: "zh-TW", native: "繁體中文", html: "zh-TW", dir: "ltr" },
    { code: "en", native: "English", html: "en", dir: "ltr" },
    { code: "es", native: "Español", html: "es", dir: "ltr" },
    { code: "fr", native: "Français", html: "fr", dir: "ltr" },
    { code: "de", native: "Deutsch", html: "de", dir: "ltr" },
    { code: "ja", native: "日本語", html: "ja", dir: "ltr" },
    { code: "ko", native: "한국어", html: "ko", dir: "ltr" },
    { code: "pt", native: "Português", html: "pt", dir: "ltr" },
    { code: "ru", native: "Русский", html: "ru", dir: "ltr" },
    { code: "ar", native: "العربية", html: "ar", dir: "rtl" },
    { code: "hi", native: "हिन्दी", html: "hi", dir: "ltr" },
    { code: "it", native: "Italiano", html: "it", dir: "ltr" },
    { code: "nl", native: "Nederlands", html: "nl", dir: "ltr" },
    { code: "tr", native: "Türkçe", html: "tr", dir: "ltr" },
    { code: "pl", native: "Polski", html: "pl", dir: "ltr" },
    { code: "vi", native: "Tiếng Việt", html: "vi", dir: "ltr" },
    { code: "th", native: "ไทย", html: "th", dir: "ltr" },
    { code: "id", native: "Bahasa Indonesia", html: "id", dir: "ltr" },
    { code: "ms", native: "Bahasa Melayu", html: "ms", dir: "ltr" },
    { code: "sv", native: "Svenska", html: "sv", dir: "ltr" },
    { code: "no", native: "Norsk", html: "no", dir: "ltr" },
    { code: "da", native: "Dansk", html: "da", dir: "ltr" },
    { code: "fi", native: "Suomi", html: "fi", dir: "ltr" },
    { code: "el", native: "Ελληνικά", html: "el", dir: "ltr" },
    { code: "he", native: "עברית", html: "he", dir: "rtl" },
    { code: "cs", native: "Čeština", html: "cs", dir: "ltr" },
    { code: "ro", native: "Română", html: "ro", dir: "ltr" },
    { code: "hu", native: "Magyar", html: "hu", dir: "ltr" },
    { code: "uk", native: "Українська", html: "uk", dir: "ltr" },
    { code: "bn", native: "বাংলা", html: "bn", dir: "ltr" },
    { code: "ur", native: "اردو", html: "ur", dir: "rtl" },
    { code: "fa", native: "فارسی", html: "fa", dir: "rtl" },
    { code: "fil", native: "Filipino", html: "fil", dir: "ltr" },
    { code: "sw", native: "Kiswahili", html: "sw", dir: "ltr" },
    { code: "ta", native: "தமிழ்", html: "ta", dir: "ltr" }
  ];

  const COUNTRY = {
    CN: "zh", TW: "zh-TW", HK: "zh-TW", MO: "zh-TW",
    US: "en", GB: "en", AU: "en", NZ: "en", IE: "en", CA: "en", SG: "en", ZA: "en", NG: "en", KE: "en", GH: "en",
    JM: "en", TT: "en", BZ: "en", BS: "en", BB: "en", GY: "en", MT: "en",
    ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es", VE: "es", EC: "es", GT: "es", CU: "es",
    BO: "es", DO: "es", HN: "es", PY: "es", SV: "es", NI: "es", CR: "es", PA: "es", UY: "es", PR: "es", GQ: "es",
    FR: "fr", BE: "fr", LU: "fr", MC: "fr", SN: "fr", CI: "fr", ML: "fr", BF: "fr", NE: "fr", TG: "fr", BJ: "fr",
    GN: "fr", CD: "fr", CG: "fr", GA: "fr", CM: "fr", MG: "fr", HT: "fr",
    DE: "de", AT: "de", CH: "de", LI: "de",
    JP: "ja", KR: "ko", KP: "ko",
    PT: "pt", BR: "pt", AO: "pt", MZ: "pt", CV: "pt", GW: "pt", ST: "pt", TL: "pt",
    RU: "ru", BY: "ru", KZ: "ru", KG: "ru",
    SA: "ar", AE: "ar", EG: "ar", IQ: "ar", JO: "ar", KW: "ar", QA: "ar", BH: "ar", OM: "ar", LB: "ar",
    SY: "ar", YE: "ar", LY: "ar", TN: "ar", DZ: "ar", MA: "ar", SD: "ar", MR: "ar", PS: "ar",
    IN: "hi", IT: "it", SM: "it", VA: "it",
    NL: "nl", SR: "nl", AW: "nl",
    TR: "tr", CY: "el", GR: "el",
    PL: "pl", VN: "vi", TH: "th", ID: "id",
    MY: "ms", BN: "ms",
    SE: "sv", NO: "no", DK: "da", FI: "fi",
    IL: "he", CZ: "cs", RO: "ro", MD: "ro", HU: "hu", UA: "uk",
    BD: "bn", PK: "ur", IR: "fa", AF: "fa",
    PH: "fil", TZ: "sw", UG: "sw", RW: "sw",
    LK: "ta"
  };

  const CODE_SET = {};
  LANGS.forEach((item) => { CODE_SET[item.code] = item; });

  function meta(code) {
    return CODE_SET[code] || CODE_SET.en;
  }

  function isLang(code) {
    return Boolean(CODE_SET[code]);
  }

  function fromNavigator() {
    const list = [navigator.language].concat(navigator.languages || []);
    for (let i = 0; i < list.length; i++) {
      const raw = String(list[i] || "").toLowerCase();
      if (!raw) continue;
      if (raw.indexOf("zh-tw") === 0 || raw.indexOf("zh-hk") === 0 || raw.indexOf("zh-mo") === 0 || raw.indexOf("zh-hant") === 0) return "zh-TW";
      if (raw.indexOf("zh") === 0) return "zh";
      if (raw.indexOf("fil") === 0 || raw.indexOf("tl") === 0) return "fil";
      if (raw.indexOf("nb") === 0 || raw.indexOf("nn") === 0 || raw.indexOf("no") === 0) return "no";
      const short = raw.slice(0, 2);
      if (isLang(short)) return short;
      if (isLang(raw)) return raw;
    }
    return "en";
  }

  function fromCountry(country) {
    const code = String(country || "").toUpperCase();
    return COUNTRY[code] || "";
  }

  function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("timeout")), ms);
      promise.then((value) => {
        clearTimeout(timer);
        resolve(value);
      }, (error) => {
        clearTimeout(timer);
        reject(error);
      });
    });
  }

  async function lookupCountry() {
    const endpoints = [
      "https://ipwho.is/",
      "https://get.geojs.io/v1/ip/country.json",
      "https://ipapi.co/json/"
    ];
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const response = await withTimeout(fetch(endpoints[i], { cache: "no-store" }), 3500);
        if (!response.ok) continue;
        const data = await response.json();
        const country = data.country_code || data.country || data.countryCode;
        if (country && String(country).length === 2) return String(country).toUpperCase();
      } catch (error) {}
    }
    return "";
  }

  function applyDocument(code) {
    const info = meta(code);
    document.documentElement.lang = info.html;
    document.documentElement.dir = info.dir;
    document.documentElement.classList.toggle("is-rtl", info.dir === "rtl");
  }

  function loadLocale(code) {
    window.FED_LOCALES = window.FED_LOCALES || {};
    if (window.FED_LOCALES[code]) return Promise.resolve(window.FED_LOCALES[code]);
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "locales/" + code + ".js?v=20261231d";
      script.onload = () => {
        if (window.FED_LOCALES[code]) resolve(window.FED_LOCALES[code]);
        else reject(new Error("locale"));
      };
      script.onerror = () => reject(new Error("locale"));
      document.head.appendChild(script);
    });
  }

  async function ensureLocale(code) {
    try {
      return await loadLocale(code);
    } catch (error) {
      if (code !== "en") return loadLocale("en");
      throw error;
    }
  }

  async function detect(options) {
    const opts = options || {};
    if (opts.allowPass) {
      const passed = sessionStorage.getItem("fedPassLang");
      if (passed) {
        sessionStorage.removeItem("fedPassLang");
        if (isLang(passed)) return passed;
      }
    }
    const forced = new URLSearchParams(location.search).get("lang");
    if (forced && isLang(forced) && opts.allowQuery) return forced;
    const country = await lookupCountry();
    return fromCountry(country) || fromNavigator();
  }

  function ready(options) {
    return detect(options).then((code) => {
      applyDocument(code);
      return code;
    });
  }

  window.FED_I18N = {
    langs: LANGS,
    meta: meta,
    isLang: isLang,
    ready: ready,
    detect: detect,
    applyDocument: applyDocument,
    loadLocale: ensureLocale,
    fromCountry: fromCountry,
    lookupCountry: lookupCountry
  };
})();
