const STORAGE_KEY_UI_THEME = "wor_ui_theme_v2";

const UI_THEMES = [
  { id: "default-dark", label: "主题：默认深色" },
  { id: "light-white", label: "主题：浅色白底" },
  { id: "warm-beige", label: "主题：米白护眼" },
  { id: "light-gray", label: "主题：浅灰简约" },
  { id: "dark-blue", label: "主题：深蓝夜色" },
  { id: "dark-green", label: "主题：深绿护眼" },
  { id: "dark-red", label: "主题：暗红配色" },
  { id: "dark-purple", label: "主题：深紫配色" },
  { id: "pure-black", label: "主题：纯黑模式" }
];

window.WoRTheme = {
  apply(themeId) {
    const valid = UI_THEMES.some((t) => t.id === themeId) ? themeId : "default-dark";
    document.documentElement.setAttribute("data-theme", valid);
    localStorage.setItem(STORAGE_KEY_UI_THEME, valid);
    const sel = document.getElementById("uiThemeSelect");
    if (sel && sel.value !== valid) sel.value = valid;
  },

  init() {
    const saved = localStorage.getItem(STORAGE_KEY_UI_THEME) || "default-dark";
    this.apply(saved);

    const navRight = document.querySelector(".top-nav .lang-switcher");
    if (navRight && !document.getElementById("uiThemeSelect")) {
      const wrap = document.createElement("div");
      wrap.className = "theme-switcher";
      wrap.innerHTML = `
        <select id="uiThemeSelect" class="theme-select" title="切换界面主题">
          ${UI_THEMES.map((t) => `<option value="${t.id}" ${t.id === saved ? "selected" : ""}>${t.label}</option>`).join("")}
        </select>
      `;
      navRight.parentNode.insertBefore(wrap, navRight);
      document.getElementById("uiThemeSelect").addEventListener("change", (e) => {
        this.apply(e.target.value);
      });
    }

    // 多标签页切换主题实时同步
    window.addEventListener("storage", (e) => {
      if (e.key === STORAGE_KEY_UI_THEME && e.newValue) {
        this.apply(e.newValue);
      }
    });
  }
};

(function () {
  const saved = localStorage.getItem(STORAGE_KEY_UI_THEME) || "default-dark";
  document.documentElement.setAttribute("data-theme", saved);
})();

window.addEventListener("DOMContentLoaded", () => {
  window.WoRTheme.init();
});
