
/* ==========================================
   PROJECT CARD COMPONENT
========================================== */

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

function createExternalLink(url, label) {
    const validatedUrl = safeUrl(url);

    if (!validatedUrl) return "";

    return `
        <a
            href="${escapeHtml(validatedUrl)}"
            target="_blank"
            rel="noopener noreferrer"
        >
            ${escapeHtml(label)}
            <span aria-hidden="true">↗</span>
        </a>
    `;
}

function getStatusClass(status = "") {
    const normalized = status.toLowerCase();

    if (normalized.includes("progress")) {
        return "badge-progress";
    }

    if (normalized.includes("published")) {
        return "badge-published";
    }

    return "badge-neutral";
}

export function createProjectCard(project) {
    const title = escapeHtml(project.title);
    const category = escapeHtml(project.category);
    const description = escapeHtml(project.description);
    const status = escapeHtml(project.status);

    const image = assetUrl(project.image);

    const tags = (project.tools ?? [])
        .map(tool => `
            <span class="tag">
                ${escapeHtml(tool)}
            </span>
        `)
        .join("");

    const featured = project.featured
        ? `<span class="featured-badge">Featured</span>`
        : "";

    const links = [
        createExternalLink(project.article, "Medium"),
        createExternalLink(project.kaggle, "Kaggle"),
        createExternalLink(project.repo, "GitHub"),
        createExternalLink(project.demo, "Live dashboard")
    ].filter(Boolean).join("");

    return `
        <article class="project-card ${
            project.featured ? "is-featured" : ""
        }">

            <div class="card-media">

                <div
                    class="card-fallback"
                    ${image ? "hidden" : ""}
                >
                    <div>
                        <strong>${category}</strong>
                        <p>Project preview unavailable</p>
                    </div>
                </div>

                ${image ? `
                    <img
                        class="card-cover"
                        src="${escapeHtml(image)}"
                        alt="${title} project preview"
                        loading="lazy"
                        decoding="async"
                    >
                ` : ""}

            </div>

            <div class="card-body">

                <div class="card-top">
                    <span class="card-type">
                        ${category}
                    </span>

                    ${featured}
                </div>

                <span class="badge ${getStatusClass(project.status)}">
                    ${status}
                </span>

                <h3>${title}</h3>

                <p>${description}</p>

                <div class="tag-list">
                    ${tags}
                </div>

                ${links ? `
                    <div class="card-links">
                        ${links}
                    </div>
                ` : ""}

            </div>

        </article>
    `;
}

/* ==========================================
   IMAGE FALLBACK MANAGEMENT
========================================== */

export function initProjectImages(container) {
    container.querySelectorAll(".card-cover").forEach(image => {
        function showFallback() {
            image.hidden = true;

            const fallback = image
                .closest(".card-media")
                ?.querySelector(".card-fallback");

            if (fallback) {
                fallback.hidden = false;
            }
        }

        image.addEventListener("error", showFallback, {
            once: true
        });

        if (image.complete && image.naturalWidth === 0) {
            showFallback();
        }
    });
}

/* ==========================================
   PROJECT GRID RENDERER
========================================== */

export function renderProjectGrid(container, projects) {
    if (!container) return;

    if (!projects.length) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No matching projects</h3>
                <p>Try another search term or category.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = projects
        .map(createProjectCard)
        .join("");

    initProjectImages(container);
}