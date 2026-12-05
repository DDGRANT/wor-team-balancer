const STORAGE_KEY_UI_THEME = "wor_ui_theme_v1";

const UI_THEMES = [
  { id: "dark-gold", label: "🌑 暗金军规" },
  { id: "parchment", label: "📜 复古羊皮纸" },
  { id: "antietam-olive", label: "🌲 硝烟橄榄绿" },
  { id: "potomac-blue", label: "🌊 午夜深海蓝" },
  { id: "crimson-bronze", label: "🔥 复古赤铜" }
];

window.WoRTheme = {
  apply(themeId) {
    const valid = UI_THEMES.some((t) => t.id === themeId) ? themeId : "dark-gold";
    document.documentElement.setAttribute("data-theme", valid);
    localStorage.setItem(STORAGE_KEY_UI_THEME, valid);
    const sel = document.getElementById("uiThemeSelect");
    if (sel && sel.value !== valid) sel.value = valid;
  },

  init() {
    const saved = localStorage.getItem(STORAGE_KEY_UI_THEME) || "dark-gold";
    this.apply(saved);

    const navRight = document.querySelector(".top-nav .lang-switcher");
    if (navRight && !document.getElementById("uiThemeSelect")) {
      const wrap = document.createElement("div");
      wrap.className = "theme-switcher";
      wrap.innerHTML = `
        <select id="uiThemeSelect" class="theme-select" title="切换界面主题 UI Theme">
          ${UI_THEMES.map((t) => `<option value="${t.id}" ${t.id === saved ? "selected" : ""}>${t.label}</option>`).join("")}
        </select>
      `;
      navRight.parentNode.insertBefore(wrap, navRight);
      document.getElementById("uiThemeSelect").addEventListener("change", (e) => {
        this.apply(e.target.value);
      });
    }
  }
};

// Apply theme immediately before DOMContentLoaded to avoid flash
(function () {
  const saved = localStorage.getItem(STORAGE_KEY_UI_THEME) || "dark-gold";
  document.documentElement.setAttribute("data-theme", saved);
})();

window.addEventListener("DOMContentLoaded", () => {
  window.WoRTheme.init();
});
