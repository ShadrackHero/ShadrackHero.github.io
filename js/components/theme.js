
/* ==========================================
   THEME MANAGEMENT
========================================== */

import {
    readStorage,
    writeStorage
} from "../utils/helpers.js";

const STORAGE_KEY = "theme";

export function initTheme() {
    const root = document.documentElement;
    const toggle = document.querySelector("#theme-toggle");

    const preference = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    function applyTheme(theme, persist = false) {
        root.dataset.theme = theme;

        if (toggle) {
            const isDark = theme === "dark";

            toggle.setAttribute(
                "aria-label",
                isDark
                    ? "Switch to light theme"
                    : "Switch to dark theme"
            );

            toggle.setAttribute(
                "aria-pressed",
                String(isDark)
            );
        }

        if (persist) {
            writeStorage(STORAGE_KEY, theme);
        }
    }

    const savedTheme = readStorage(STORAGE_KEY);

    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : preference.matches
                ? "dark"
                : "light";

    applyTheme(initialTheme);

    toggle?.addEventListener("click", () => {
        const nextTheme =
            root.dataset.theme === "dark"
                ? "light"
                : "dark";

        applyTheme(nextTheme, true);
    });

    preference.addEventListener("change", event => {
        const saved = readStorage(STORAGE_KEY);

        if (saved !== "dark" && saved !== "light") {
            applyTheme(event.matches ? "dark" : "light");
        }
    });
}