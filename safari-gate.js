(function () {
  const BLOCKED = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|MicroMessenger|Telegram|FBAN|FBAV|Instagram|Line\/|Twitter|Snapchat|GSA\/|DuckDuckGo|YaBrowser|UCBrowser|MQQBrowser|QQBrowser|QQ\/|Weibo|AlipayClient|DingTalk|; wv|WebView/i;

  function isIPhoneNativeSafari() {
    const ua = navigator.userAgent || "";
    if (!/iPhone/.test(ua) || /iPad|iPod/.test(ua)) return false;
    if (BLOCKED.test(ua)) return false;
    if (window.navigator.standalone === true) return true;
    return /Version\/[\d.]+/.test(ua) && /Safari\//.test(ua);
  }

  function safariHref() {
    return String(location.href).replace(/^https?:\/\//i, "x-safari-https://");
  }

  function openSafari() {
    const target = safariHref();
    try {
      location.href = target;
    } catch (error) {}
    window.setTimeout(() => {
      const link = document.createElement("a");
      link.href = target;
      link.rel = "noopener";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
    }, 40);
  }

  function copyLink() {
    const text = location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    try { document.execCommand("copy"); } catch (error) {}
    input.remove();
  }

  function modal() {
    return document.getElementById("safariGate");
  }

  function showModal() {
    const gate = modal();
    if (!gate) return;
    gate.hidden = false;
    gate.classList.add("is-open");
    document.documentElement.classList.add("safari-locked");
  }

  function hideModal() {
    const gate = modal();
    if (!gate) return;
    gate.hidden = true;
    gate.classList.remove("is-open");
    document.documentElement.classList.remove("safari-locked");
  }

  function fill(copy) {
    if (!copy) return;
    const lead = document.getElementById("safariLead");
    const note = document.getElementById("safariNote");
    const btn = document.getElementById("safariBtn");
    const copied = document.getElementById("safariCopied");
    if (lead) lead.textContent = copy.safariLead || "";
    if (note) note.textContent = copy.safariNote || "";
    if (btn) btn.textContent = copy.safariBtn || "";
    if (copied) copied.dataset.ready = copy.safariCopied || "";
  }

  function bind() {
    const gate = modal();
    const btn = document.getElementById("safariBtn");
    if (!gate || !btn || btn.dataset.bound) return;
    btn.dataset.bound = "1";
    gate.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openSafari();
      copyLink().then(() => {
        const copied = document.getElementById("safariCopied");
        if (copied && copied.dataset.ready) copied.textContent = copied.dataset.ready;
      });
    });
    document.addEventListener("keydown", (event) => {
      if (!document.documentElement.classList.contains("safari-locked")) return;
      if (event.key === "Escape" || event.key === "Tab") {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
  }

  function boot() {
    bind();
    if (isIPhoneNativeSafari()) {
      hideModal();
      return;
    }
    showModal();
    openSafari();
  }

  window.FED_SAFARI = {
    isIPhoneNativeSafari: isIPhoneNativeSafari,
    fill: fill,
    boot: boot
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
