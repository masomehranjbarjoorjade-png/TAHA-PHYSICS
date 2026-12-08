/* TAHA Windows / Chromium PWA installer */
(function () {
  "use strict";
  if (window.__tahaInstallPromptInit) return;
  window.__tahaInstallPromptInit = true;

  let deferredPrompt = null;
  const standalone = () =>
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;

  const button = document.createElement("button");
  button.type = "button";
  button.id = "tahaInstallAppButton";
  button.textContent = "⬇ نصب برنامه روی ویندوز";
  button.setAttribute("aria-label", "نصب برنامه در ویندوز");
  button.style.cssText = [
    "position:fixed",
    "left:18px",
    "bottom:18px",
    "z-index:2147483000",
    "display:flex",
    "align-items:center",
    "gap:9px",
    "padding:13px 18px",
    "border:1px solid #ffe6a0",
    "border-radius:14px",
    "background:linear-gradient(135deg,#ffe28a,#c58a27)",
    "color:#111827",
    "font:800 14px Tahoma,Arial,sans-serif",
    "box-shadow:0 8px 26px #0007",
    "cursor:pointer"
  ].join(";");

  function setLabel(label, disabled) {
    button.textContent = label;
    button.disabled = !!disabled;
    button.style.opacity = disabled ? "0.86" : "1";
    button.style.cursor = disabled ? "default" : "pointer";
  }

  function showManualHelp() {
    const message =
      "برای نصب برنامه روی ویندوز:\n\n" +
      "۱. این سایت را در Google Chrome یا Microsoft Edge باز کن.\n" +
      "۲. منوی سه‌نقطهٔ مرورگر را باز کن.\n" +
      "۳. گزینهٔ «Install app» یا «Install this site as an app» را انتخاب کن.\n" +
      "۴. نصب را تأیید کن.\n\n" +
      "بعد از نصب، برنامه در پنجرهٔ جدا باز می‌شود و مرورگر می‌تواند گزینهٔ «Open in app» را کنار نوار آدرس نشان دهد.";
    window.alert(message);
  }

  button.addEventListener("click", async function () {
    if (!deferredPrompt) {
      showManualHelp();
      return;
    }
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    button.disabled = true;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === "accepted") {
        setLabel("✓ درخواست نصب ثبت شد", true);
      } else {
        setLabel("↻ نصب برنامه", false);
      }
    } catch (error) {
      console.warn("PWA install prompt was not available:", error);
      setLabel("⬇ نصب برنامه روی ویندوز", false);
      showManualHelp();
    }
  });

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    setLabel("⬇ نصب برنامه", false);
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    setLabel("✓ برنامه نصب شد", true);
  });

  function mountButton() {
    if (!document.body || document.getElementById(button.id)) return;
    document.body.appendChild(button);
    if (standalone()) setLabel("✓ برنامه در پنجرهٔ مستقل باز است", true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountButton, { once: true });
  } else {
    mountButton();
  }

  if (standalone()) setLabel("✓ برنامه در پنجرهٔ مستقل باز است", true);
})();
