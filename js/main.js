
/* ==========================================
   SHADRECK NGOMANE
   PROFESSIONAL PORTFOLIO PLATFORM
========================================== */

import { projects } from "../data/projects.js";
import {
    initHomepage
} from "./features/homepage.js";
import {
    initAdvancedProjectLibrary
} from "./features/project-library.js";

import {
    validateProjects
} from "./utils/validators.js";

import {
    getPortfolioStatistics
} from "./services/portfolio-service.js";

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

const modules = [

    ["Theme", initTheme],

    ["Navigation", initNavigation],

    ["Footer", initFooter],

    ["Project library", initProjectLibrary],

    ["Homepage", initHomepage],

    ["Advanced project library", initAdvancedProjectLibrary],

    ["Animations", initAnimations]

];

function isDevelopment() {

    return [
        "localhost",
        "127.0.0.1",
        "[::1]"
    ].includes(window.location.hostname);
}

function validateData() {

    const result = validateProjects(projects);

    if (!result.valid) {

        console.group("[Portfolio] Data validation errors");

        result.errors.forEach(error =>
            console.error(error)
        );

        console.groupEnd();
    }

    if (isDevelopment()) {

        console.groupCollapsed(
            "[Portfolio] Data quality report"
        );

        console.info(
            `Validation: ${result.valid ? "PASSED" : "FAILED"}`
        );

        console.info(
            `Errors: ${result.errors.length}`
        );

        console.info(
            `Documentation warnings: ${result.warnings.length}`
        );

        result.warnings.forEach(warning =>
            console.info(warning)
        );

        console.groupEnd();
    }

    return result.valid;
}

function initializeApplication() {

    const startTime = performance.now();

    const dataValid = validateData();

    let successfulModules = 0;

    modules.forEach(([name, initialize]) => {

        if (
            !dataValid &&
            [
                "Project library",
                "Homepage",
                "Advanced project library"
            ].includes(name)
        ) {

            const grid = document.querySelector(
                "#project-grid, #library-grid"
            );

            if (grid) {

                grid.textContent =
                    "The project library is temporarily unavailable.";
            }

            return;
        } {

            const grid =
                document.querySelector("#project-grid");

            if (grid) {

                grid.textContent =
                    "The project library is temporarily unavailable.";
            }

            return;
        }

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

    if (isDevelopment()) {

        console.groupCollapsed(
            "[Portfolio] Portfolio intelligence"
        );

        console.table(
            getPortfolioStatistics()
        );

        console.groupEnd();
    }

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