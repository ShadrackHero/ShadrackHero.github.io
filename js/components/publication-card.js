
/* ==========================================
   RESEARCH PUBLICATION COMPONENT
========================================== */

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

export function renderPublications(container, publications) {

    if (!container) return;

    if (!publications.length) {

        container.textContent =
            "Research publications will appear here.";

        return;
    }

    container.innerHTML = publications.map(publication => {

        const image = assetUrl(publication.image);
        const url = safeUrl(publication.url);

        return `

            <article class="publication-card">

                <div class="publication-media">

                    ${image ? `
                        <img
                            src="${escapeHtml(image)}"
                            alt="${escapeHtml(publication.title)}"
                            loading="lazy"
                            decoding="async"
                        >
                    ` : ""}

                </div>

                <div class="publication-content">

                    <div class="publication-meta">

                        <span class="badge badge-published">
                            ${escapeHtml(publication.platform)}
                        </span>

                        <span>
                            ${escapeHtml(publication.type)}
                        </span>

                    </div>

                    <h3>
                        ${escapeHtml(publication.title)}
                    </h3>

                    <p>
                        ${escapeHtml(publication.description)}
                    </p>

                    ${url ? `
                        <a
                            class="text-link"
                            href="${escapeHtml(url)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Read on ${escapeHtml(publication.platform)} ↗
                        </a>
                    ` : ""}

                </div>

            </article>
        `;

    }).join("");

    container.querySelectorAll("img").forEach(image => {

        const fallback = () => {
            image.hidden = true;
        };

        image.addEventListener("error", fallback);

        if (image.complete && image.naturalWidth === 0) {
            fallback();
        }
    });
}