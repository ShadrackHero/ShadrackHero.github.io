
/* ==========================================
   METADATA-DRIVEN PROJECT SEARCH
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

            project.id,
            project.slug,
            project.title,
            project.shortTitle,
            project.description,
            project.objective,
            project.category,
            project.domain,
            project.status,

            ...(project.tools ?? []),
            ...(project.methodology ?? []),
            ...(project.dataSources ?? []),
            ...(project.deliverables ?? [])

        ].filter(Boolean).join(" "));

        return tokens.every(token =>
            searchableText.includes(token)
        );
    });
}