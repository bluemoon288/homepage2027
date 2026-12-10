/* =====================================================
   HOTEL ASTORIA 2027
   MAIN.JS
===================================================== */

"use strict";

/* =====================================================
   HELPERS
===================================================== */

const $ = (selector) =>
    document.querySelector(selector);

const $$ = (selector) =>
    document.querySelectorAll(selector);

/* =====================================================
   MOBILE NAVIGATION
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const toggle =
        $(".mobile-toggle");

    const menu =
        $(".nav-menu");

    if (!toggle || !menu) return;

    const openMenu = () => {

        menu.classList.add("active");

        toggle.setAttribute(
            "aria-expanded",
            "true"
        );

        const firstLink =
            menu.querySelector("a");

        firstLink?.focus();
    };

    const closeMenu = () => {

        menu.classList.remove("active");

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.focus();
    };

    toggle.addEventListener(
        "click",
        () => {

            const expanded =
                toggle.getAttribute(
                    "aria-expanded"
                ) === "true";

            expanded
                ? closeMenu()
                : openMenu();

        }
    );

    document.addEventListener(
        "keydown",
        (event) => {

            const expanded =
                toggle.getAttribute(
                    "aria-expanded"
                ) === "true";

            if (event.key === "Escape" && expanded) {
                closeMenu();
            }

        }
    );

    menu.addEventListener(
        "click",
        (event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
                closeMenu();
            }
        }
    );

});

       