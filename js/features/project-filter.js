
/* ==========================================
   PROJECT LIBRARY CONTROLLER
========================================== */

import {
    getAllProjects,
    queryProjects
} from "../services/project-service.js";

import {
    renderProjectGrid
} from "../components/project-card.js";

export function initProjectLibrary() {

    const grid =
        document.querySelector("#project-grid");

    const count =
        document.querySelector("#project-count");

    const searchInput =
        document.querySelector("#project-search");

    const resetButton =
        document.querySelector("#reset-filters");

    const filterButtons = [
        ...document.querySelectorAll(".filter-btn")
    ];

    if (!grid) return;

    const totalProjects = getAllProjects().length;

    const state = {
        category: "All",
        technology: "All",
        domain: "All",
        query: "",
        featuredOnly: false
    };

    function render() {

        const results = queryProjects(state);

        renderProjectGrid(grid, results);

        if (count) {

            count.textContent =
                `${results.length} of ${totalProjects} projects`;
        }

        filterButtons.forEach(button => {

            button.setAttribute(
                "aria-pressed",

                String(
                    button.dataset.filter === state.category
                )
            );
        });
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            state.category =
                button.dataset.filter || "All";

            render();
        });
    });

    searchInput?.addEventListener("input", event => {

        state.query = event.target.value;

        render();
    });

    resetButton?.addEventListener("click", () => {

        Object.assign(state, {
            category: "All",
            technology: "All",
            domain: "All",
            query: "",
            featuredOnly: false
        });

        if (searchInput) {
            searchInput.value = "";
        }

        render();
    });

    render();
}