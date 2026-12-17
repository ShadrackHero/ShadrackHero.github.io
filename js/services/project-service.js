
/* ==========================================
   PROJECT DATA SERVICE
========================================== */

import { projects } from "../../data/projects.js";

import {
    normalizeText
} from "../utils/helpers.js";

import {
    searchProjects
} from "../features/project-search.js";

export function getAllProjects() {
    return [...projects];
}

export function getProjectById(id) {
    return projects.find(project =>
        project.id === id
    ) ?? null;
}

export function getProjectBySlug(slug) {
    return projects.find(project =>
        project.slug === slug
    ) ?? null;
}

export function getFeaturedProjects(limit = Infinity) {
    return projects
        .filter(project => project.featured)
        .slice(0, limit);
}

export function getProjectsByCategory(category) {

    if (!category || category === "All") {
        return getAllProjects();
    }

    return projects.filter(project =>
        project.category === category
    );
}

export function getProjectsByTechnology(technology) {

    const target = normalizeText(technology);

    return projects.filter(project =>

        project.tools.some(tool =>
            normalizeText(tool) === target
        )

    );
}

export function getProjectCategories() {

    return [
        ...new Set(
            projects.map(project => project.category)
        )
    ].sort();
}

export function getProjectDomains() {

    return [
        ...new Set(
            projects.map(project => project.domain)
        )
    ].sort();
}

export function getProjectTechnologies() {

    return [
        ...new Set(
            projects.flatMap(project => project.tools)
        )
    ].sort();
}

export function getRelatedProjects(slug) {

    const project = getProjectBySlug(slug);

    if (!project) return [];

    return (project.relatedProjects ?? [])
        .map(getProjectBySlug)
        .filter(Boolean);
}

export function queryProjects({
    category = "All",
    technology = "All",
    domain = "All",
    query = "",
    featuredOnly = false
} = {}) {

    let results = getAllProjects();

    if (category !== "All") {

        results = results.filter(project =>
            project.category === category
        );
    }

    if (technology !== "All") {

        const target = normalizeText(technology);

        results = results.filter(project =>

            project.tools.some(tool =>
                normalizeText(tool) === target
            )

        );
    }

    if (domain !== "All") {

        results = results.filter(project =>
            project.domain === domain
        );
    }

    if (featuredOnly) {

        results = results.filter(project =>
            project.featured
        );
    }

    return searchProjects(results, query);
}