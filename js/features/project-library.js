
/* ==========================================
   ADVANCED PROJECT LIBRARY CONTROLLER
========================================== */

import {
    getAllProjects,
    getProjectCategories,
    getProjectTechnologies,
    getProjectDomains,
    queryProjects
} from "../services/project-service.js";

import {
    renderProjectGrid
} from "../components/project-card.js";

import {
    getPortfolioStatistics
} from "../services/portfolio-service.js";

import {
    DEFAULT_LIBRARY_STATE,
    readLibraryState,
    writeLibraryState
} from "../utils/url-state.js";

import {
    escapeHtml
} from "../utils/helpers.js";


export function initAdvancedProjectLibrary() {

    const page = document.querySelector(
        '[data-page="projects"]'
    );

    if (!page) return;

    const elements = {

        grid: document.querySelector("#library-grid"),

        search: document.querySelector("#library-search"),

        category: document.querySelector("#library-category"),

        technology: document.querySelector("#library-technology"),

        domain: document.querySelector("#library-domain"),

        featured: document.querySelector("#library-featured"),

        sort: document.querySelector("#library-sort"),

        reset: document.querySelector("#library-reset"),

        count: document.querySelector("#library-count"),

        summary: document.querySelector("#library-summary"),

        activeFilters:
            document.querySelector("#library-active-filters"),

        viewButtons: [
            ...document.querySelectorAll("[data-library-view]")
        ]
    };

    if (!elements.grid) return;

    const categories = getProjectCategories();
    const technologies = getProjectTechnologies();
    const domains = getProjectDomains();

    const totalProjects = getAllProjects().length;

    let state = {
        ...DEFAULT_LIBRARY_STATE,
        ...readLibraryState()
    };


    /* ======================================
       FILTER OPTION GENERATION
    ====================================== */

    function populateSelect(select, values, label) {

        if (!select) return;

        select.innerHTML = `

            <option value="All">
                ${escapeHtml(label)}
            </option>

            ${values.map(value => `
                <option value="${escapeHtml(value)}">
                    ${escapeHtml(value)}
                </option>
            `).join("")}

        `;
    }

    populateSelect(
        elements.category,
        categories,
        "All disciplines"
    );

    populateSelect(
        elements.technology,
        technologies,
        "All technologies"
    );

    populateSelect(
        elements.domain,
        domains,
        "All domains"
    );


    /* ======================================
       STATE VALIDATION
    ====================================== */

    function validateState() {

        if (!["All", ...categories].includes(state.category)) {
            state.category = "All";
        }

        if (!["All", ...technologies].includes(state.technology)) {
            state.technology = "All";
        }

        if (!["All", ...domains].includes(state.domain)) {
            state.domain = "All";
        }

        if (![
            "default",
            "az",
            "za",
            "featured"
        ].includes(state.sort)) {
            state.sort = "default";
        }

        if (!["grid", "list"].includes(state.view)) {
            state.view = "grid";
        }
    }


    /* ======================================
       CONTROL SYNCHRONIZATION
    ====================================== */

    function syncControls() {

        if (elements.search) {
            elements.search.value = state.query;
        }

        if (elements.category) {
            elements.category.value = state.category;
        }

        if (elements.technology) {
            elements.technology.value = state.technology;
        }

        if (elements.domain) {
            elements.domain.value = state.domain;
        }

        if (elements.featured) {
            elements.featured.checked = state.featuredOnly;
        }

        if (elements.sort) {
            elements.sort.value = state.sort;
        }

        elements.viewButtons.forEach(button => {

            const active =
                button.dataset.libraryView === state.view;

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });
    }


    /* ======================================
       SORTING
    ====================================== */

    function sortProjects(projects) {

        const results = [...projects];

        switch (state.sort) {

            case "az":

                return results.sort((a, b) =>
                    a.title.localeCompare(b.title)
                );

            case "za":

                return results.sort((a, b) =>
                    b.title.localeCompare(a.title)
                );

            case "featured":

                return results.sort((a, b) =>
                    Number(b.featured) - Number(a.featured)
                );

            default:

                return results;
        }
    }


    /* ======================================
       ACTIVE FILTER INDICATORS
    ====================================== */

    function renderActiveFilters() {

        if (!elements.activeFilters) return;

        const filters = [];

        if (state.query.trim()) {

            filters.push({
                key: "query",
                label: `Search: ${state.query.trim()}`
            });
        }

        if (state.category !== "All") {

            filters.push({
                key: "category",
                label: state.category
            });
        }

        if (state.technology !== "All") {

            filters.push({
                key: "technology",
                label: state.technology
            });
        }

        if (state.domain !== "All") {

            filters.push({
                key: "domain",
                label: state.domain
            });
        }

        if (state.featuredOnly) {

            filters.push({
                key: "featuredOnly",
                label: "Featured only"
            });
        }

        elements.activeFilters.innerHTML = filters.map(filter => `

            <button
                type="button"
                class="active-filter"
                data-remove-filter="${escapeHtml(filter.key)}"
                aria-label="Remove ${escapeHtml(filter.label)} filter"
            >

                ${escapeHtml(filter.label)}

                <span aria-hidden="true">×</span>

            </button>

        `).join("");

        elements.activeFilters.hidden =
            filters.length === 0;
    }


    /* ======================================
       LIBRARY RENDERER
    ====================================== */

    function render() {

        const results = sortProjects(
            queryProjects(state)
        );

        elements.grid.classList.toggle(
            "library-list",
            state.view === "list"
        );

        renderProjectGrid(
            elements.grid,
            results
        );

        if (elements.count) {

            elements.count.textContent =
                `${results.length} of ${totalProjects} projects`;
        }

        renderActiveFilters();
    }


    /* ======================================
       CENTRAL STATE UPDATE
    ====================================== */

    function updateState(
        changes,
        { replace = false } = {}
    ) {

        state = {
            ...state,
            ...changes
        };

        validateState();
        syncControls();
        render();

        writeLibraryState(
            state,
            { replace }
        );
    }


    /* ======================================
       EVENT LISTENERS
    ====================================== */

    elements.search?.addEventListener("input", event => {

        updateState(
            { query: event.target.value },
            { replace: true }
        );
    });

    elements.category?.addEventListener("change", event => {

        updateState({
            category: event.target.value
        });
    });

    elements.technology?.addEventListener("change", event => {

        updateState({
            technology: event.target.value
        });
    });

    elements.domain?.addEventListener("change", event => {

        updateState({
            domain: event.target.value
        });
    });

    elements.featured?.addEventListener("change", event => {

        updateState({
            featuredOnly: event.target.checked
        });
    });

    elements.sort?.addEventListener("change", event => {

        updateState({
            sort: event.target.value
        });
    });

    elements.viewButtons.forEach(button => {

        button.addEventListener("click", () => {

            updateState({
                view: button.dataset.libraryView
            });
        });
    });

    elements.reset?.addEventListener("click", () => {

        updateState({
            ...DEFAULT_LIBRARY_STATE
        });
    });

    elements.activeFilters?.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-remove-filter]"
        );

        if (!button) return;

        const key = button.dataset.removeFilter;

        if (
            !Object.prototype.hasOwnProperty.call(
                DEFAULT_LIBRARY_STATE,
                key
            )
        ) return;

        updateState({
            [key]: DEFAULT_LIBRARY_STATE[key]
        });
    });


    /* ======================================
       BROWSER HISTORY
    ====================================== */

    window.addEventListener("popstate", () => {

        state = {
            ...DEFAULT_LIBRARY_STATE,
            ...readLibraryState()
        };

        validateState();
        syncControls();
        render();
    });


    /* ======================================
       DYNAMIC LIBRARY STATISTICS
    ====================================== */

    function renderSummary() {

        if (!elements.summary) return;

        const statistics = getPortfolioStatistics();

        const metrics = [

            {
                value: statistics.totalProjects,
                label: "Projects"
            },

            {
                value: categories.length,
                label: "Disciplines"
            },

            {
                value: statistics.domains,
                label: "Application domains"
            },

            {
                value: statistics.featuredProjects,
                label: "Featured projects"
            }
        ];

        elements.summary.innerHTML = metrics.map(metric => `

            <article class="library-stat">

                <strong>
                    ${String(metric.value).padStart(2, "0")}
                </strong>

                <span>
                    ${escapeHtml(metric.label)}
                </span>

            </article>

        `).join("");
    }


    /* ======================================
       INITIALIZATION
    ====================================== */

    validateState();
    syncControls();
    renderSummary();
    render();

    writeLibraryState(
        state,
        { replace: true }
    );
}
