(() => {
  const key = "X-MOOD PLATFORM-install-prompt-dismissed-until";
  let deferredPrompt = null;
  let panel = null;

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  const isIos = () => /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const isMacSafari = () =>
    /Macintosh|Mac OS X/.test(navigator.userAgent) &&
    /Safari/.test(navigator.userAgent) &&
    !/Chrome|Chromium|Edg/.test(navigator.userAgent);

  function getDismissedUntil() {
    try {
      return Number(window.localStorage.getItem(key) || 0);
    } catch (_) {
      return 0;
    }
  }

  function setDismissedUntil(timestamp) {
    try {
      window.localStorage.setItem(key, String(timestamp));
    } catch (_) {
      // Keep installation guidance available when storage is restricted.
    }
  }

  function instructions() {
    if (isIos()) {
      return "على iPhone أو iPad: افتح قائمة المشاركة في Safari ثم اختر «إضافة إلى الشاشة الرئيسية».";
    }
    if (isMacSafari()) {
      return "في Safari على Mac: اختر File ثم Add to Dock لإضافة X-MOOD PLATFORM كتطبيق من Dock.";
    }
    if (/Android/.test(navigator.userAgent)) {
      return "اضغط تثبيت إذا ظهرت نافذة المتصفح. أو افتح قائمة المتصفح (⋮) واختر Install app أو Add to Home screen.";
    }
    return "على الكمبيوتر: استخدم أيقونة التثبيت في شريط العنوان، أو افتح قائمة المتصفح (⋮ أو …) واختر Install app أو تثبيت X-MOOD PLATFORM.";
  }

  function showPanel() {
    if (panel || isStandalone() || Date.now() < getDismissedUntil()) return;
    panel = document.createElement("section");
    panel.className = "X-MOOD PLATFORM-install-panel";
    // This is a non-modal install hint; do not announce it as a blocking dialog.
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-live", "polite");
    panel.setAttribute("aria-label", "تثبيت تطبيق X-MOOD PLATFORM");
    panel.innerHTML = `
      <button class="X-MOOD PLATFORM-install-close" type="button" aria-label="إغلاق">×</button>
      <div class="X-MOOD PLATFORM-install-copy">
        <strong>${isIos() ? "أضف X-MOOD PLATFORM إلى جهازك" : "ثبّت X-MOOD PLATFORM كتطبيق مستقل"}</strong>
        <span>${isIos()
          ? "استخدم X-MOOD PLATFORM الآن من Safari وأضفها إلى الشاشة الرئيسية للوصول السريع."
          : "افتح X-MOOD PLATFORM كتطبيق مستقل من سطح المكتب أو قائمة التطبيقات، بدلاً من البحث عن تبويب المتصفح كل مرة."}</span>
      </div>
      <button class="X-MOOD PLATFORM-install-action" type="button">${deferredPrompt ? "تثبيت تطبيق X-MOOD PLATFORM" : "عرض طريقة التثبيت"}</button>
      <span class="X-MOOD PLATFORM-install-help" aria-live="polite"></span>
    `;
    document.body.appendChild(panel);

    panel.querySelector(".X-MOOD PLATFORM-install-close").addEventListener("click", () => {
      setDismissedUntil(Date.now() + 7 * 24 * 60 * 60 * 1000);
      panel.remove();
      panel = null;
    });

    panel.querySelector(".X-MOOD PLATFORM-install-action").addEventListener("click", async () => {
      const currentPanel = panel;
      const help = currentPanel?.querySelector(".X-MOOD PLATFORM-install-help");
      const action = currentPanel?.querySelector(".X-MOOD PLATFORM-install-action");
      if (deferredPrompt) {
        const promptEvent = deferredPrompt;
        deferredPrompt = null;
        try {
          await promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          if (choice?.outcome === "accepted") {
            currentPanel?.remove();
            if (panel === currentPanel) panel = null;
          } else if (help) {
            help.textContent = "لم يتم التثبيت الآن. يمكنك المحاولة لاحقاً من قائمة المتصفح.";
            if (action) action.textContent = "عرض طريقة التثبيت";
          }
        } catch (_) {
          if (help) {
            help.textContent = "تعذر فتح نافذة التثبيت. يمكنك التثبيت لاحقاً من قائمة المتصفح.";
          }
          if (action) action.textContent = "عرض طريقة التثبيت";
        }
      } else if (help) {
        help.textContent = instructions();
      }
    });
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    showPanel();
    if (panel) {
      const action = panel.querySelector(".X-MOOD PLATFORM-install-action");
      if (action) action.textContent = "تثبيت تطبيق X-MOOD PLATFORM";
    }
  });

  window.addEventListener("appinstalled", () => {
    panel?.remove();
    panel = null;
    deferredPrompt = null;
  });

  window.addEventListener("load", () => {
    if (!isStandalone()) showPanel();
  }, { once: true });
})();
