
/* ==========================================
   SHADRECK NGOMANE
   PROFESSIONAL PORTFOLIO PLATFORM

   Phase 8 — Application Entry Point
========================================== */

// Data layer
import {
    reportDocumentationQuality
} from "./utils/documentation-report.js";
import { projects } from "../data/projects.js";
import {
    initResearchHub
} from "./features/research-hub.js";
import {
    validateProjects
} from "./utils/validators.js";

import {
    getPortfolioStatistics
} from "./services/portfolio-service.js";


// Shared components

import {
    initTheme
} from "./components/theme.js";

import {
    initNavigation
} from "./components/navigation.js";

import {
    renderSiteHeader
} from "./components/site-header.js";

import {
    renderSiteFooter
} from "./components/site-footer.js";


// Application features
import {
    initProfessionalPages
} from "./features/professional-pages.js";
import {
    initProjectLibrary
} from "./features/project-filter.js";

import {
    initHomepage
} from "./features/homepage.js";

import {
    initAdvancedProjectLibrary
} from "./features/project-library.js";

import {
    initCaseStudy
} from "./features/case-study.js";

import {
    initAnimations
} from "./features/animations.js";


/* ==========================================
   MODULE REGISTRY
========================================== */



/* ==========================================
   MODULE REGISTRY
   Phase 10 — Professional Platform
========================================== */

const modules = [

    {
        name: "Site header",
        initialize: renderSiteHeader,
        requiresData: false
    },

    {
        name: "Site footer",
        initialize: renderSiteFooter,
        requiresData: false
    },

    {
        name: "Theme",
        initialize: initTheme,
        requiresData: false
    },

    {
        name: "Navigation",
        initialize: initNavigation,
        requiresData: false
    },

    {
        name: "Project library",
        initialize: initProjectLibrary,
        requiresData: true
    },

    {
        name: "Homepage",
        initialize: initHomepage,
        requiresData: true
    },

    {
        name: "Advanced project library",
        initialize: initAdvancedProjectLibrary,
        requiresData: true
    },

    {
        name: "Case study",
        initialize: initCaseStudy,
        requiresData: true
    },

    {
        name: "Research hub",
        initialize: initResearchHub,
        requiresData: true
    },

    {
        name: "Professional pages",
        initialize: initProfessionalPages,
        requiresData: false
    },

    {
        name: "Animations",
        initialize: initAnimations,
        requiresData: false
    }

];


/* ==========================================
   ENVIRONMENT DETECTION
========================================== */

function isDevelopment() {

    return [
        "localhost",
        "127.0.0.1",
        "[::1]"
    ].includes(window.location.hostname);

}


/* ==========================================
   DATA QUALITY VALIDATION
========================================== */

function validateData() {

    const result = validateProjects(projects);

    if (isDevelopment() || !result.valid) {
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
        result.errors.forEach(error => {
            console.error(error);
        });

        result.warnings.forEach(warning => {

            console.info(warning);

        });

        console.groupEnd();

    }

    return result.valid;

}


/* ==========================================
   APPLICATION INITIALIZATION
========================================== */

function initializeApplication() {

    const startTime = performance.now();

    const dataValid = validateData();

    const results = [];

    let successfulModules = 0;

    let failedModules = 0;

    let skippedModules = 0;


    for (const module of modules) {

        const moduleStart = performance.now();


        // Skip data-dependent modules only
        // when catalogue validation fails.

        if (module.requiresData && !dataValid) {

            skippedModules++;

            results.push({

                module: module.name,

                status: "SKIPPED",

                duration: "0 ms"

            });

            continue;

        }


        try {

            // Execute the module.

            module.initialize();

            successfulModules++;

            results.push({

                module: module.name,

                status: "OK",

                duration:
                    `${(performance.now() - moduleStart).toFixed(2)} ms`

            });

        } catch (error) {

            failedModules++;

            results.push({

                module: module.name,

                status: "FAILED",

                duration:
                    `${(performance.now() - moduleStart).toFixed(2)} ms`

            });

            console.error(

                `[Portfolio] ${module.name} initialization failed.`,

                error

            );

        }

    }


    /* Data validation fallback */

    if (!dataValid) {

        document.querySelectorAll(

            "#project-grid, " +
            "#library-grid, " +
            "#case-study-root, " +
            "#featured-project-grid"

        ).forEach(container => {

            container.textContent =
                "Project content is temporarily unavailable.";

        });

    }


    /* Development diagnostics */


    /* Development diagnostics */

    if (isDevelopment()) {

        console.groupCollapsed(
            "[Portfolio] Module initialization report"
        );

        console.table(results);

        console.groupEnd();


        console.groupCollapsed(
            "[Portfolio] Portfolio intelligence"
        );

        console.table(
            getPortfolioStatistics()
        );

        console.groupEnd();


        /* Phase 11 — Documentation intelligence */

        /* Phase 11 — Documentation intelligence */

        try {

            reportDocumentationQuality();

        } catch (error) {

            console.error(
                "[Portfolio] Documentation assessment failed.",
                error
            );

        }

    }
    /* Final application report */

    const duration = (
        performance.now() - startTime
    ).toFixed(2);


    console.info(

        `[Portfolio] ${successfulModules}/${modules.length} ` +
        `modules initialized in ${duration} ms.`

    );


    if (failedModules || skippedModules) {

        console.warn(

            `[Portfolio] Failed: ${failedModules} | ` +
            `Skipped: ${skippedModules}`

        );

    }

}


/* ==========================================
   APPLICATION BOOTSTRAP
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeApplication,

        { once: true }

    );

} else {

    initializeApplication();

}
