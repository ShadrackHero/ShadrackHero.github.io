
/* ==========================================
   DERIVED PUBLICATIONS REGISTRY
========================================== */

import { projects } from "./projects.js";

export const publications = projects.flatMap(project => {

    const entries = [];

    if (project.article) {

        entries.push({
            id: `${project.id}-MEDIUM`,

            projectId: project.id,
            projectSlug: project.slug,

            title: project.title,

            platform: "Medium",
            type: "Research article",

            description: project.description,

            image: project.image,

            url: project.article
        });
    }

    if (project.kaggle) {

        entries.push({
            id: `${project.id}-KAGGLE`,

            projectId: project.id,
            projectSlug: project.slug,

            title: project.title,

            platform: "Kaggle",
            type: "Research notebook",

            description: project.description,

            image: project.image,

            url: project.kaggle
        });
    }

    return entries;
});