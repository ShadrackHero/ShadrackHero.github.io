
/* ==========================================
   HOMEPAGE CONTROLLER
========================================== */

import {
    profile
} from "../../data/profile.js";

import {
    publications
} from "../../data/publications.js";

import {
    getProjectBySlug,
    getFeaturedProjects
} from "../services/project-service.js";

import {
    renderProjectGrid
} from "../components/project-card.js";

import {
    renderProfileCard
} from "../components/profile-card.js";

import {
    renderStatistics
} from "../components/statistics.js";

import {
    renderPublications
} from "../components/publication-card.js";

import {
    renderTechnologyEcosystem
} from "../components/technology-card.js";

import {
    assetUrl
} from "../utils/helpers.js";

export function initHomepage() {

    const homepage =
        document.querySelector("[data-page='home']");

    if (!homepage) return;

    // Professional profile.

    renderProfileCard(
        document.querySelector("#hero-profile")
    );

    // Portfolio statistics.

    renderStatistics(
        document.querySelector("#portfolio-statistics")
    );

    // Curated featured projects.

    const preferredProjects = [
        "economic-recovery",
        "gridonomics",
        "orderflow"
    ];

    const selectedProjects = preferredProjects
        .map(getProjectBySlug)
        .filter(Boolean);

    const featuredProjects = [
        ...selectedProjects,

        ...getFeaturedProjects().filter(project =>
            !selectedProjects.some(
                selected => selected.id === project.id
            )
        )

    ].slice(0, 3);

    renderProjectGrid(
        document.querySelector("#featured-project-grid"),
        featuredProjects
    );

    // Research publications.

    renderPublications(
        document.querySelector("#homepage-publications"),
        publications
    );

    // Interactive technical ecosystem.

    renderTechnologyEcosystem(
        document.querySelector("#technology-ecosystem")
    );

    // Centralized CV reference.

    document.querySelectorAll("[data-cv-link]")
        .forEach(link => {

            link.href = assetUrl(profile.assets.cv);

        });
}