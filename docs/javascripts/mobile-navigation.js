(() => {
  "use strict";

  const STORAGE_KEY = "workhubama-mobile-navigation-v1";

  function loadState() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "null");
      if (saved && Array.isArray(saved.back) && Array.isArray(saved.forward)) return saved;
    } catch (_) {}
    return { current: window.location.href, back: [], forward: [] };
  }

  const state = loadState();
  state.current = window.location.href;

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function addMobileNavigation() {
    if (document.getElementById("site-mobile-navigation")) return;

    const navigation = document.createElement("nav");
    navigation.id = "site-mobile-navigation";
    navigation.className = "site-mobile-navigation";
    navigation.setAttribute("aria-label", "Mobile page navigation");

    const buttons = {};

    function updateButtons() {
      buttons.back.disabled = state.back.length === 0;
      buttons.forward.disabled = state.forward.length === 0;
    }

    function navigateHistory(direction) {
      const source = direction === "back" ? state.back : state.forward;
      const destination = direction === "back" ? state.forward : state.back;
      if (!source.length) return;

      const target = source.pop();
      destination.push(window.location.href);
      state.current = target;
      saveState();
      window.location.assign(target);
    }

    const controls = [
      { key: "back", label: "Back", text: "←", action: () => navigateHistory("back") },
      { key: "forward", label: "Forward", text: "→", action: () => navigateHistory("forward") },
      { key: "refresh", label: "Refresh", text: "↻", action: () => window.location.reload() },
      { key: "home", label: "Home", text: "⌂", action: () => window.location.assign("/") }
    ];

    controls.forEach(({ key, label, text, action }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "site-mobile-navigation-button";
      button.setAttribute("aria-label", label);
      button.title = label;
      button.textContent = text;
      button.addEventListener("click", action);
      buttons[key] = button;
      navigation.appendChild(button);
    });

    document.body.appendChild(navigation);
    updateButtons();

    // Record same-origin page links before MkDocs Material handles instant navigation.
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest && event.target.closest("a[href]");
      if (!anchor || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
          anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      let target;
      try {
        target = new URL(anchor.href, window.location.href);
      } catch (_) {
        return;
      }
      if (target.origin !== window.location.origin) return;

      const current = new URL(window.location.href);
      if (target.pathname === current.pathname &&
          target.search === current.search &&
          target.hash === current.hash) return;

      state.back.push(window.location.href);
      state.forward = [];
      state.current = target.href;
      saveState();
      updateButtons();
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addMobileNavigation, { once: true });
  } else {
    addMobileNavigation();
  }
})();