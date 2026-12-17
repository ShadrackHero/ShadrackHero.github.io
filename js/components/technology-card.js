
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
    escapeHtml,
    assetUrl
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

                    <h3>
                        ${escapeHtml(category)}
                    </h3>

                    <span>
                        ${tools.length} registered
                    </span>

                </div>

                <div class="technology-items">

                    ${tools.map(tool => {

                        const count =
                            getProjectsByTechnology(tool.name).length;

                        const content = `

                            <span class="technology-name">
                                ${escapeHtml(tool.name)}
                            </span>

                            <span class="technology-count">

                                ${count === 0
                                    ? "Toolkit"
                                    : `${count} project${count === 1 ? "" : "s"}`
                                }

                            </span>

                        `;

                        if (count === 0) {

                            return `

                                <div class="technology-item technology-static">

                                    ${content}

                                </div>

                            `;
                        }

                        const url = new URL(
                            assetUrl("pages/projects.html")
                        );

                        url.searchParams.set(
                            "technology",
                            tool.name
                        );

                        return `

                            <a
                                class="technology-item"
                                href="${escapeHtml(url.href)}"
                                aria-label="Explore ${count} projects using ${escapeHtml(tool.name)}"
                            >

                                ${content}

                            </a>

                        `;

                    }).join("")}

                </div>

            </article>

        `;

    }).join("");
}