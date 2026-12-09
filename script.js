"use strict";

(() => {
  const root = document.documentElement;
  const STORAGE_KEY = "cv-theme";
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  const currentTheme = () =>
    root.dataset.theme === "auto"
      ? prefersDark.matches
        ? "dark"
        : "light"
      : root.dataset.theme;

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      /* non bloquant */
    }
  });

  document
    .getElementById("printBtn")
    .addEventListener("click", () => window.print());
})();
