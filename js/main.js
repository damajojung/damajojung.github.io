// This file is loaded in the <head>, so the saved theme and language
// are applied before the page is drawn (no flash of the wrong colours).

const root = document.documentElement;

// Saved choice first, otherwise the visitor's system / browser setting
let theme = localStorage.getItem("theme")
    || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let lang = localStorage.getItem("lang")
    || (navigator.language.startsWith("de") ? "de" : "en");

root.dataset.theme = theme;
root.lang = lang;

document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.getElementById("theme-toggle");
    const langButton = document.getElementById("lang-toggle");
    const title = document.querySelector("title");

    // Descriptions for screen readers and mouse-over
    const labels = {
        en: { theme: "Switch between light and dark mode", lang: "ENG/DEU: switch to German" },
        de: { theme: "Zwischen hellem und dunklem Modus wechseln", lang: "ENG/DEU: zu Englisch wechseln" },
    };

    function update() {
        root.dataset.theme = theme;
        root.lang = lang;
        document.title = title.dataset[lang];
        themeButton.title = labels[lang].theme;
        themeButton.setAttribute("aria-label", labels[lang].theme);
        langButton.title = labels[lang].lang;
        langButton.setAttribute("aria-label", labels[lang].lang);
    }

    themeButton.addEventListener("click", () => {
        theme = theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", theme);
        update();
    });

    langButton.addEventListener("click", () => {
        lang = lang === "en" ? "de" : "en";
        localStorage.setItem("lang", lang);
        update();
    });

    // Only one dropdown open at a time; close on a click elsewhere or Escape
    const menus = document.querySelectorAll("nav details");

    document.addEventListener("click", (event) => {
        menus.forEach((menu) => {
            if (!menu.contains(event.target)) menu.open = false;
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        menus.forEach((menu) => {
            if (!menu.open) return;
            menu.open = false;
            menu.querySelector("summary").focus();
        });
    });

    update();
});
