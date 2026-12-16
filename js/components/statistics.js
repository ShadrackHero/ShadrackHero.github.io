
/* ==========================================
   PORTFOLIO STATISTICS COMPONENT
========================================== */

import {
    getPortfolioStatistics
} from "../services/portfolio-service.js";

import {
    escapeHtml
} from "../utils/helpers.js";

export function renderStatistics(container) {

    if (!container) return;

    const statistics = getPortfolioStatistics();

    const metrics = [

        {
            value: statistics.totalProjects,
            label: "Documented projects",
            description: "Analytics, engineering and research",
            icon: "01"
        },

        {
            value: statistics.publications,
            label: "Research publications",
            description: "Medium and Kaggle",
            icon: "02"
        },

        {
            value: statistics.technologies,
            label: "Registered technologies",
            description: "Tools and quantitative methods",
            icon: "03"
        },

        {
            value: statistics.domains,
            label: "Application domains",
            description: "Multidisciplinary problem-solving",
            icon: "04"
        },

        {
            value: statistics.qualifications,
            label: "Academic qualifications",
            description:
                `${statistics.completedQualifications} completed`,
            icon: "05"
        },

        {
            value: statistics.certifications,
            label: "Professional credentials",
            description: "Continuous professional development",
            icon: "06"
        }
    ];

    container.innerHTML = metrics.map(metric => `

        <article class="stat-card">

            <div class="stat-card-top">

                <span class="stat-index">
                    / ${escapeHtml(metric.icon)}
                </span>

                <span class="stat-indicator"
                    aria-hidden="true"></span>

            </div>

            <strong class="stat-value">
                ${String(metric.value).padStart(2, "0")}
            </strong>

            <h3>${escapeHtml(metric.label)}</h3>

            <p>${escapeHtml(metric.description)}</p>

        </article>

    `).join("");
}