
/* ==========================================
   RESEARCH CARD COMPONENTS
========================================== */

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

import {
    formatCitation
} from "../services/research-service.js";


/* ==========================================
   RESEARCH INTERESTS
========================================== */

export function renderResearchInterests(
    container,
    interests
) {

    if (!container) return;

    container.innerHTML = interests.map(interest => `

        <article class="research-interest-card">

            <div class="research-interest-top">

                <span class="research-symbol"
                      aria-hidden="true">

                    ${escapeHtml(interest.icon)}

                </span>

                <span class="research-reference">

                    ${escapeHtml(interest.id)}

                </span>

            </div>

            <h3>${escapeHtml(interest.title)}</h3>

            <p>${escapeHtml(interest.description)}</p>

            <div class="research-related-links">

                ${interest.relatedProjects.map(project => `

                    <a href="${escapeHtml(assetUrl(
                        `pages/projects/${project.slug}.html`
                    ))}">

                        ${escapeHtml(project.shortTitle)} ↗

                    </a>

                `).join("")}

            </div>

        </article>

    `).join("");

}


/* ==========================================
   RESEARCH PUBLICATIONS
========================================== */

export function renderResearchPublications(
    container,
    publications
) {

    if (!container) return;

    if (!publications.length) {

        container.innerHTML = `

            <div class="empty-state">

                <h3>No matching research outputs</h3>

                <p>Try a different search or platform.</p>

            </div>

        `;

        return;

    }

    container.innerHTML = publications.map(
        (publication, index) => {

        const image = assetUrl(publication.image);

        const url = safeUrl(publication.url);

        const caseStudyUrl = assetUrl(
            `pages/projects/${publication.projectSlug}.html`
        );

        return `

            <article class="research-publication-card">

                <div class="research-publication-media">

                    ${image ? `

                        <img
                            src="${escapeHtml(image)}"
                            alt="${escapeHtml(publication.title)}"
                            loading="lazy"
                            decoding="async"
                        >

                    ` : ""}

                </div>

                <div class="research-publication-content">

                    <div class="publication-meta">

                        <span class="badge badge-published">

                            ${escapeHtml(publication.platform)}

                        </span>

                        <span>

                            ${escapeHtml(
                                publication.publicationType ||
                                publication.type
                            )}

                        </span>

                    </div>

                    <h3>${escapeHtml(publication.title)}</h3>

                    <p class="research-author">

                        ${escapeHtml(
                            (publication.authors ?? [
                                "Shadreck Ngomane"
                            ]).join(", ")
                        )}

                        ${publication.year
                            ? ` · ${escapeHtml(publication.year)}`
                            : ""}

                    </p>

                    <p>

                        ${escapeHtml(publication.description)}

                    </p>

                    <div class="tag-list">

                        ${(publication.keywords ?? [])
                            .map(keyword => `

                                <span class="tag">

                                    ${escapeHtml(keyword)}

                                </span>

                            `).join("")}

                    </div>

                    <div class="research-publication-actions">

                        ${url ? `

                            <a
                                class="button button-primary"
                                href="${escapeHtml(url)}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                View on
                                ${escapeHtml(publication.platform)} ↗

                            </a>

                        ` : ""}

                        <a
                            class="button button-outline"
                            href="${escapeHtml(caseStudyUrl)}"
                        >

                            Case study

                        </a>

                        <button
                            type="button"
                            class="button button-ghost"
                            data-citation-index="${index}"
                        >

                            Copy reference

                        </button>

                    </div>

                    <p class="citation-feedback"
                       aria-live="polite"></p>

                </div>

            </article>

        `;

    }).join("");


    container.querySelectorAll(
        ".research-publication-media img"
    ).forEach(image => {

        const fallback = () => {

            image.hidden = true;

            image.parentElement.classList.add(
                "image-unavailable"
            );

        };

        image.addEventListener(
            "error",
            fallback,
            { once: true }
        );

        if (
            image.complete &&
            image.naturalWidth === 0
        ) {

            fallback();

        }

    });


    container.querySelectorAll(
        "[data-citation-index]"
    ).forEach(button => {

        button.addEventListener("click", async () => {

            const publication = publications[
                Number(button.dataset.citationIndex)
            ];

            if (!publication) return;

            const citation = formatCitation(publication);

            const feedback = button
                .closest(".research-publication-content")
                ?.querySelector(".citation-feedback");

            try {

                await navigator.clipboard.writeText(
                    citation
                );

                if (feedback) {

                    feedback.textContent =
                        "Reference copied to clipboard.";

                }

            } catch {

                if (feedback) {

                    feedback.textContent = citation;

                }

            }

        });

    });

}


/* ==========================================
   ONGOING RESEARCH
========================================== */

export function renderOngoingResearch(
    container,
    studies
) {

    if (!container) return;

    container.innerHTML = studies.map(study => {

        const project = study.project;

        const url = assetUrl(
            `pages/projects/${study.projectSlug}.html`
        );

        const repo = safeUrl(project?.repo);

        return `

            <article class="ongoing-research-card">

                <div class="ongoing-research-heading">

                    <span class="badge badge-progress">

                        Research in progress

                    </span>

                    <span class="research-reference">

                        ${escapeHtml(study.researchArea)}

                    </span>

                </div>

                <h3>${escapeHtml(study.title)}</h3>

                <p>${escapeHtml(study.description)}</p>

                <div class="research-question">

                    <h4>Research question</h4>

                    <p>

                        ${escapeHtml(study.researchQuestion)}

                    </p>

                </div>

                <h4>Proposed research roadmap</h4>

                <ol class="research-roadmap">

                    ${study.stages.map((stage, index) => `

                        <li>

                            <span class="roadmap-index">

                                ${String(index + 1)
                                    .padStart(2, "0")}

                            </span>

                            <div class="roadmap-content">

                                <div class="roadmap-heading">

                                    <strong>

                                        ${escapeHtml(stage.title)}

                                    </strong>

                                    <span class="badge ${
                                        stage.status === "In progress"
                                            ? "badge-progress"
                                            : "badge-neutral"
                                    }">

                                        ${escapeHtml(stage.status)}

                                    </span>

                                </div>

                                <p>

                                    ${escapeHtml(stage.description)}

                                </p>

                            </div>

                        </li>

                    `).join("")}

                </ol>

                <div class="case-actions">

                    <a
                        class="button button-primary"
                        href="${escapeHtml(url)}"
                    >

                        Explore research case study ↗

                    </a>

                    ${repo ? `

                        <a
                            class="button button-outline"
                            href="${escapeHtml(repo)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >

                            Source repository ↗

                        </a>

                    ` : ""}

                </div>

            </article>

        `;

    }).join("");

}
