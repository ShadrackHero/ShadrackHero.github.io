
/* ==========================================
   RESEARCH INTELLIGENCE SERVICE
========================================== */

import {
    projects
} from "../../data/projects.js";

import {
    publications
} from "../../data/publications.js";

import {
    researchProfile,
    publicationMetadata,
    ongoingResearch
} from "../../data/research.js";

import {
    getProjectBySlug
} from "./project-service.js";

import {
    normalizeText
} from "../utils/helpers.js";


export function getResearchProjects() {

    return projects.filter(project =>
        project.category === "Research"
    );

}


export function getResearchPublications() {

    return publications.map(publication => ({

        ...publication,

        ...(publicationMetadata[
            publication.projectSlug
        ] ?? {})

    }));

}


export function getResearchStatistics() {

    return {

        researchProjects:
            getResearchProjects().length,

        publications:
            getResearchPublications().length,

        ongoingStudies:
            ongoingResearch.length,

        researchInterests:
            researchProfile.interests.length

    };

}


export function getPublicationPlatforms() {

    return [
        ...new Set(
            getResearchPublications()
                .map(item => item.platform)
        )
    ].sort();

}


export function getResearchInterests() {

    return researchProfile.interests.map(interest => ({

        ...interest,

        relatedProjects:
            interest.projects
                .map(getProjectBySlug)
                .filter(Boolean)

    }));

}


export function getOngoingResearch() {

    return ongoingResearch.map(research => ({

        ...research,

        project:
            getProjectBySlug(research.projectSlug)

    }));

}


export function queryPublications({

    platform = "All",
    query = ""

} = {}) {

    let results = getResearchPublications();

    if (platform !== "All") {

        results = results.filter(publication =>
            publication.platform === platform
        );

    }

    const tokens = normalizeText(query)
        .split(/\s+/)
        .filter(Boolean);

    if (!tokens.length) return results;

    return results.filter(publication => {

        const searchableText = normalizeText([

            publication.title,
            publication.description,
            publication.platform,
            publication.publicationType,

            ...(publication.authors ?? []),
            ...(publication.keywords ?? [])

        ].filter(Boolean).join(" "));

        return tokens.every(token =>
            searchableText.includes(token)
        );

    });

}


/* ==========================================
   REFERENCE FORMATTING
========================================== */

export function formatCitation(publication) {

    const authors =
        publication.authors?.length
            ? publication.authors.join(", ")
            : "Shadreck Ngomane";

    const year = publication.year ?? "n.d.";

    const type =
        publication.publicationType ||
        publication.type ||
        "Online resource";

    return (
        `${authors} (${year}). ` +
        `${publication.title}. ` +
        `[${type}]. ` +
        `${publication.platform}. ` +
        `${publication.url}`
    );

}
