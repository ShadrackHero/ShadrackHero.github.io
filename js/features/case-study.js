
/* ==========================================
   TECHNICAL CASE STUDY RENDERING ENGINE
========================================== */
import {

    isProjectVisible,

    canShowDetailedDocumentation

} from "../services/disclosure-service.js";

import {

    renderResearchDisclosure

} from "../components/research-disclosure.js";

import {
    caseStudies
} from "../../data/case-studies.js";

import {
    getProjectBySlug,
    getRelatedProjects
} from "../services/project-service.js";

import {
    renderProjectGrid
} from "../components/project-card.js";

import {
    renderProjectGallery
} from "../components/project-gallery.js";

import {
    renderProjectArchitecture
} from "../components/project-architecture.js";

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

function renderList(
    items = [],
    emptyMessage = "Documentation is not yet available."
) {

    if (!items.length) {

        return `
            <p class="case-muted">
                ${escapeHtml(emptyMessage)}
            </p>
        `;
    }

    return `

        <ul class="case-list">

            ${items.map(item => `
                <li>${escapeHtml(item)}</li>
            `).join("")}

        </ul>

    `;
}

function renderExternalLinks(project) {

    const links = [

        ["Source repository", project.repo],

        ["Live dashboard", project.demo],

        ["Read research article", project.article],

        ["Explore Kaggle notebook", project.kaggle]

    ];

    return links.map(([label, value], index) => {

        const url = safeUrl(value);

        if (!url) return "";

        return `

            <a
                class="button ${index === 0
                ? "button-primary"
                : "button-outline"
            }"
                href="${escapeHtml(url)}"
                target="_blank"
                rel="noopener noreferrer"
            >

                ${escapeHtml(label)} ↗

            </a>

        `;

    }).join("");
}

function renderMetrics(metrics = []) {

    if (!metrics.length) return "";

    return `

        <div class="case-metrics">

            ${metrics.map(metric => `

                <article class="case-metric">

                    <strong>

                        ${escapeHtml(metric.value)}

                    </strong>

                    <span>

                        ${escapeHtml(metric.label)}

                    </span>

                </article>

            `).join("")}

        </div>

    `;
}

function renderSection(id, number, title, content) {

    return `

        <section
            class="case-section"
            id="${escapeHtml(id)}"
            aria-labelledby="${escapeHtml(id)}-title"
        >

            <span class="section-index">

                ${escapeHtml(number)} / CASE STUDY

            </span>

            <h2 id="${escapeHtml(id)}-title">

                ${escapeHtml(title)}

            </h2>

            ${content}

        </section>

    `;
}

/* ==========================================
   RESTRICTED RESEARCH CASE STUDY
========================================== */

function renderRestrictedCaseStudy(root, project) {

    const homeUrl = assetUrl("index.html");

    const libraryUrl = assetUrl("pages/projects.html");


    document.title =

        `${project.shortTitle} | Shadreck Ngomane`;


    document.querySelector(

        'meta[name="description"]'

    )?.setAttribute(

        "content",

        project.description

    );


    root.innerHTML = `

        <section class="case-hero">

            <div class="container">

                <nav
                    class="breadcrumbs"
                    aria-label="Breadcrumb"
                >

                    <a href="${escapeHtml(homeUrl)}">

                        Home

                    </a>

                    <span aria-hidden="true">/</span>

                    <a href="${escapeHtml(libraryUrl)}">

                        Projects

                    </a>

                    <span aria-hidden="true">/</span>

                    <span aria-current="page">

                        Research

                    </span>

                </nav>


                <div class="case-meta">

                    <span class="case-project-id">

                        ${escapeHtml(project.id)}

                    </span>

                    <span class="badge badge-neutral">

                        Postgraduate Research

                    </span>

                    <span class="badge badge-progress">

                        ${escapeHtml(project.status)}

                    </span>

                </div>


                <h1>

                    ${escapeHtml(project.title)}

                </h1>


                <p class="case-description">

                    ${escapeHtml(project.description)}

                </p>


                <div class="tag-list">

                    ${(project.tools ?? []).map(tool => `

                        <span class="tag">

                            ${escapeHtml(tool)}

                        </span>

                    `).join("")}

                </div>


                ${renderResearchDisclosure(project)}

            </div>

        </section>


        <section class="section">

            <div class="container">

                <span class="eyebrow">

                    Research Overview

                </span>

                <h2>Research objective</h2>

                <p>

                    ${escapeHtml(project.objective)}

                </p>


                <div class="case-actions">

                    <a
                        class="button button-outline"
                        href="${escapeHtml(libraryUrl)}"
                    >

                        Return to project library

                    </a>

                </div>

            </div>

        </section>

    `;

}

export function initCaseStudy() {

    const page = document.querySelector(
        '[data-page="case-study"]'
    );

    if (!page) return;

    const root =
        document.querySelector("#case-study-root");

    if (!root) return;

    const slug = page.dataset.project;

    const project = getProjectBySlug(slug);

    /* Invalid project route */

    if (!project || !isProjectVisible(project)) {

        root.innerHTML = `

            <div class="container section">

                <h1>Project not found</h1>

                <p>
                    This project could not be located
                    in the portfolio catalogue.
                </p>

                <a
                    class="button button-primary"
                    href="${escapeHtml(assetUrl("pages/projects.html"))}"
                >

                    Return to project library

                </a>

            </div>

        `;

        return;
    }

    const details = caseStudies[slug] ?? {};

    /* Restricted research rendering */

    if (!canShowDetailedDocumentation(project)) {

        renderRestrictedCaseStudy(root, project);

        return;

    }

    const image = assetUrl(project.image);

    const libraryUrl =
        assetUrl("pages/projects.html");

    const homeUrl =
        assetUrl("index.html");

    /* Page metadata */

    document.title =
        `${project.shortTitle} | Shadreck Ngomane`;

    document.querySelector(
        'meta[name="description"]'
    )?.setAttribute(
        "content",
        project.description
    );

    /* Table of contents */

    const sections = [

        ["overview", "Overview"],

        ["data-sources", "Data sources"],

        ["architecture", "Architecture"],

        ["methodology", "Methodology"],

        ["findings", "Findings"],

        ["deliverables", "Deliverables"],

        ["gallery", "Visualisations"],

        ["limitations", "Limitations"],

        ["reproducibility", "Reproducibility"]

    ];

    /* Main case study template */

    root.innerHTML = `

        <section class="case-hero">

            <div class="container">

                <nav
                    class="breadcrumbs"
                    aria-label="Breadcrumb"
                >

                    <a href="${escapeHtml(homeUrl)}">

                        Home

                    </a>

                    <span aria-hidden="true">/</span>

                    <a href="${escapeHtml(libraryUrl)}">

                        Projects

                    </a>

                    <span aria-hidden="true">/</span>

                    <span aria-current="page">

                        ${escapeHtml(project.shortTitle)}

                    </span>

                </nav>

                <div class="case-meta">

                    <span class="case-project-id">

                        ${escapeHtml(project.id)}

                    </span>

                    <span class="badge badge-neutral">

                        ${escapeHtml(project.category)}

                    </span>

                    <span class="badge ${project.status.toLowerCase().includes("progress")
            ? "badge-progress"
            : "badge-neutral"
        }">

                        ${escapeHtml(project.status)}

                    </span>

                </div>

                <h1>

                    ${escapeHtml(project.shortTitle)}

                </h1>

                <p class="case-subtitle">

                    ${escapeHtml(
            details.subtitle || project.title
        )}

                </p>

                <p class="case-description">

                    ${escapeHtml(project.description)}

                </p>

                <div class="tag-list">

                    ${project.tools.map(tool => `

                        <span class="tag">

                            ${escapeHtml(tool)}

                        </span>

                    `).join("")}

                </div>

                <div class="case-actions">

                    ${renderExternalLinks(project)}

                    <a
                        class="button button-outline"
                        href="#overview"
                    >

                        Explore methodology ↓

                    </a>

                </div>

                ${image ? `

                    <figure class="case-cover">

                        <img
                            src="${escapeHtml(image)}"
                            alt="${escapeHtml(project.title)}"
                            fetchpriority="high"
                        >

                        <figcaption>

                            ${escapeHtml(project.title)}

                        </figcaption>

                    </figure>

                ` : ""}

                ${renderMetrics(project.metrics)}

            </div>

        </section>

        <div class="container case-layout">

            <aside class="case-sidebar">

                <nav aria-label="Case study contents">

                    <span class="case-sidebar-label">

                        ON THIS PAGE

                    </span>

                    ${sections.map(([id, label]) => `

                        <a href="#${id}">

                            ${escapeHtml(label)}

                        </a>

                    `).join("")}

                </nav>

                <div class="case-sidebar-info">

                    <span>Application domain</span>

                    <strong>

                        ${escapeHtml(project.domain)}

                    </strong>

                </div>

            </aside>

            <div class="case-content">

                ${renderSection(
            "overview",
            "01",
            "Project overview",
            `
                        <p>
                            ${escapeHtml(project.description)}
                        </p>

                        <div class="case-objective">

                            <h3>Project objective</h3>

                            <p>
                                ${escapeHtml(project.objective)}
                            </p>

                        </div>

                        <h3>Technical highlights</h3>

                        ${renderList(details.highlights)}
                    `
        )}

                ${renderSection(
            "data-sources",
            "02",
            "Data sources",
            renderList(
                project.dataSources,
                "Detailed dataset source documentation is pending."
            )
        )}

                ${renderSection(
            "architecture",
            "03",
            "Technical architecture",
            `
                        <p class="case-muted">
                            High-level workflow based on
                            the documented project description.
                        </p>

                        <div id="case-architecture"></div>
                    `
        )}

                ${renderSection(
            "methodology",
            "04",
            "Methodology",
            `
                        <ol class="methodology-list">

                            ${project.methodology.map(
                (step, index) => `

                                    <li>

                                        <span>

                                            ${String(index + 1)
                        .padStart(2, "0")}

                                        </span>

                                        <p>

                                            ${escapeHtml(step)}

                                        </p>

                                    </li>

                                `
            ).join("")}

                        </ol>
                    `
        )}

                ${renderSection(
            "findings",
            "05",
            "Key findings",
            renderList(
                details.findings,
                "Detailed findings are pending documentation. Refer to the available project repository or publication for the current analytical results."
            )
        )}

                ${renderSection(
            "deliverables",
            "06",
            "Project deliverables",
            renderList(project.deliverables)
        )}

                ${renderSection(
            "gallery",
            "07",
            "Visualisations and outputs",
            '<div id="case-gallery"></div>'
        )}

                ${renderSection(
            "limitations",
            "08",
            "Limitations and considerations",
            renderList(
                project.limitations,
                "Project-specific limitations have not yet been fully documented."
            )
        )}

                ${renderSection(
            "reproducibility",
            "09",
            "Reproducibility",
            `
                        <p>
                            Review the available project
                            documentation and source materials
                            before reproducing the workflow.
                        </p>

                        ${renderList(details.reproducibility)}

                        <div class="case-actions">

                            ${renderExternalLinks(project)}

                        </div>
                    `
        )}

            </div>

        </div>

        <section class="section case-related">

            <div class="container">

                <div class="section-heading">

                    <div>

                        <span class="eyebrow">

                            Continue exploring

                        </span>

                        <h2>Related projects.</h2>

                    </div>

                    <a
                        class="button button-outline"
                        href="${escapeHtml(libraryUrl)}"
                    >

                        All projects ↗

                    </a>

                </div>

                <div
                    class="project-grid"
                    id="related-project-grid"
                ></div>

            </div>

        </section>

    `;

    /* Initialize reusable components */

    renderProjectArchitecture(

        root.querySelector("#case-architecture"),

        details.architecture ?? []

    );

    renderProjectGallery(

        root.querySelector("#case-gallery"),

        project.gallery ?? []

    );

    renderProjectGrid(

        root.querySelector("#related-project-grid"),

        getRelatedProjects(slug)

    );

    /* Cover image fallback */

    const cover = root.querySelector(".case-cover img");

    if (cover) {

        const hideCover = () => {

            cover.closest(".case-cover").hidden = true;
        };

        cover.addEventListener(
            "error",
            hideCover,
            { once: true }
        );

        if (
            cover.complete &&
            cover.naturalWidth === 0
        ) {

            hideCover();
        }
    }

    initCaseNavigation(root);
}

/* ==========================================
   ACTIVE CASE STUDY NAVIGATION
========================================== */

function initCaseNavigation(root) {

    const links = [

        ...root.querySelectorAll(
            '.case-sidebar a[href^="#"]'
        )

    ];

    const sections = links
        .map(link =>
            document.getElementById(
                link.getAttribute("href").slice(1)
            )
        )
        .filter(Boolean);

    let scheduled = false;

    function update() {

        const offset =

            (document.querySelector(".site-header")
                ?.offsetHeight ?? 76) + 50;

        let active = sections[0]?.id;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top <= offset
            ) {

                active = section.id;
            }
        });

        links.forEach(link => {

            const selected =

                link.getAttribute("href") === `#${active}`;

            link.classList.toggle("active", selected);

            if (selected) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");
            }
        });

        scheduled = false;
    }

    window.addEventListener("scroll", () => {

        if (scheduled) return;

        scheduled = true;

        requestAnimationFrame(update);

    }, { passive: true });

    window.addEventListener("resize", update);

    update();
}