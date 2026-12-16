
/* ==========================================
   TECHNOLOGY ECOSYSTEM COMPONENT
========================================== */

import {
    technologies
} from "../../data/technologies.js";

import {
    getProjectsByTechnology
} from "../services/project-service.js";

import {
    escapeHtml
} from "../utils/helpers.js";

export function renderTechnologyEcosystem(container) {

    if (!container) return;

    const categories = [
        ...new Set(
            technologies.map(tool => tool.category)
        )
    ];

    container.innerHTML = categories.map(category => {

        const tools = technologies.filter(tool =>
            tool.category === category
        );

        return `

            <article class="technology-group">

                <div class="technology-group-heading">

                    <h3>${escapeHtml(category)}</h3>

                    <span>${tools.length} registered</span>

                </div>

                <div class="technology-items">

                    ${tools.map(tool => {

                        const count =
                            getProjectsByTechnology(tool.name).length;

                        return `

                            <button
                                type="button"
                                class="technology-item"
                                data-technology="${escapeHtml(tool.name)}"
                                ${count === 0 ? "disabled" : ""}
                            >

                                <span class="technology-name">
                                    ${escapeHtml(tool.name)}
                                </span>

                                <span class="technology-count">
                                    ${count === 0
                                        ? "Toolkit"
                                        : `${count} project${count === 1 ? "" : "s"}`
                                    }
                                </span>

                            </button>
                        `;

                    }).join("")}

                </div>

            </article>

        `;

    }).join("");

    container.addEventListener("click", event => {

        const button =
            event.target.closest("[data-technology]");

        if (!button || button.disabled) return;

        const searchInput =
            document.querySelector("#project-search");

        const resetButton =
            document.querySelector("#reset-filters");

        const projectSection =
            document.querySelector("#projects");

        if (!searchInput || !projectSection) return;

        resetButton?.click();

        searchInput.value = button.dataset.technology;

        searchInput.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        projectSection.scrollIntoView({
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth"
        });

        searchInput.focus({ preventScroll: true });

    });
}