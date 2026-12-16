
/* ==========================================
   SHADRECK NGOMANE
   PROFESSIONAL PORTFOLIO PLATFORM

   Application entry point
========================================== */

import {
    initTheme
} from "./components/theme.js";

import {
    initNavigation
} from "./components/navigation.js";

import {
    initFooter
} from "./components/footer.js";

import {
    initProjectLibrary
} from "./features/project-filter.js";

import {
    initAnimations
} from "./features/animations.js";

/* ==========================================
   APPLICATION INITIALIZATION
========================================== */

const modules = [
    ["Theme", initTheme],
    ["Navigation", initNavigation],
    ["Footer", initFooter],
    ["Project library", initProjectLibrary],
    ["Animations", initAnimations]
];

function initializeApplication() {
    const startTime = performance.now();

    let successfulModules = 0;

    modules.forEach(([name, initialize]) => {
        try {
            initialize();
            successfulModules++;
        } catch (error) {
            console.error(
                `[Portfolio] ${name} initialization failed.`,
                error
            );
        }
    });

    const duration = (
        performance.now() - startTime
    ).toFixed(2);

    console.info(
        `[Portfolio] ${successfulModules}/${modules.length} ` +
        `modules initialized in ${duration} ms.`
    );
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeApplication,
        { once: true }
    );
} else {
    initializeApplication();
}