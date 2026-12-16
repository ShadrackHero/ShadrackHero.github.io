
/* ==========================================
   PROJECT SEARCH ENGINE
========================================== */

import {
    normalizeText
} from "../utils/helpers.js";

export function searchProjects(projects, query = "") {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery) {
        return [...projects];
    }

    const tokens = normalizedQuery
        .split(/\s+/)
        .filter(Boolean);

    return projects.filter(project => {
        const searchableText = normalizeText([
            project.title,
            project.description,
            project.category,
            project.status,
            ...(project.tools ?? [])
        ].join(" "));

        return tokens.every(token =>
            searchableText.includes(token)
        );
    });
}