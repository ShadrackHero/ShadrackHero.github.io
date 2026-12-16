
/* ==========================================
   PROJECT LIBRARY CONTROLLER
========================================== */

import {
    projects
} from "../../data/projects.js";

import {
    renderProjectGrid
} from "../components/project-card.js";

import {
    searchProjects
} from "./project-search.js";

export function initProjectLibrary() {
    const grid = document.querySelector("#project-grid");
    const count = document.querySelector("#project-count");
    const searchInput = document.querySelector("#project-search");
    const resetButton = document.querySelector("#reset-filters");

    const filterButtons = [
        ...document.querySelectorAll(".filter-btn")
    ];

    if (!grid) return;

    const state = {
        category: "All",
        query: ""
    };

    function getVisibleProjects() {
        const categorized = projects.filter(project =>
            state.category === "All" ||
            project.category === state.category
        );

        return searchProjects(categorized, state.query);
    }

    function updateFilters() {
        filterButtons.forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.filter === state.category)
            );
        });
    }

    function render() {
        const visibleProjects = getVisibleProjects();

        renderProjectGrid(grid, visibleProjects);

        if (count) {
            count.textContent =
                `${visibleProjects.length} of ${projects.length} projects`;
        }

        updateFilters();
    }

    // Category filtering.
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            state.category = button.dataset.filter || "All";
            render();
        });
    });

    // Search filtering.
    searchInput?.addEventListener("input", event => {
        state.query = event.target.value;
        render();
    });

    // Reset all filters.
    resetButton?.addEventListener("click", () => {
        state.category = "All";
        state.query = "";

        if (searchInput) {
            searchInput.value = "";
        }

        render();
    });

    render();
}