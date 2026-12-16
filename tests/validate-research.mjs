
import assert from "node:assert/strict";

import {
    researchProfile,
    publicationMetadata,
    ongoingResearch
} from "../data/research.js";

import {
    getProjectBySlug
} from "../js/services/project-service.js";

import {
    getResearchStatistics,
    getResearchPublications,
    queryPublications,
    formatCitation
} from "../js/services/research-service.js";

console.log("\nRESEARCH HUB VALIDATION\n");

/* Research interest identifiers */

const interestIds = researchProfile.interests.map(
    interest => interest.id
);

assert.equal(
    new Set(interestIds).size,
    interestIds.length
);

console.log("PASS: Unique research interest IDs");

/* Related project integrity */

for (const interest of researchProfile.interests) {

    for (const slug of interest.projects) {

        assert.ok(
            getProjectBySlug(slug),
            `Unknown research project: ${slug}`
        );

    }

}

console.log("PASS: Research project relationships");

/* Publication integrity */

const publications = getResearchPublications();

for (const publication of publications) {

    assert.ok(
        getProjectBySlug(publication.projectSlug)
    );

    assert.ok(publication.title);

    const url = new URL(publication.url);

    assert.ok(
        ["http:", "https:"].includes(url.protocol)
    );

}

console.log("PASS: Publication integrity");

/* Publication metadata relationships */

for (const slug of Object.keys(publicationMetadata)) {

    assert.ok(
        publications.some(
            publication =>
                publication.projectSlug === slug
        ),
        `Orphaned publication metadata: ${slug}`
    );

}

console.log("PASS: Publication metadata");

/* Ongoing research integrity */

for (const study of ongoingResearch) {

    assert.ok(
        getProjectBySlug(study.projectSlug)
    );

    assert.ok(
        study.stages.length > 0
    );

}

console.log("PASS: Ongoing research integrity");

/* Publication search */

const regressionResults = queryPublications({
    query: "regression"
});

assert.ok(regressionResults.length > 0);

console.log("PASS: Research search");

/* Platform filtering */

const mediumResults = queryPublications({
    platform: "Medium"
});

assert.ok(mediumResults.length > 0);

assert.ok(
    mediumResults.every(
        publication =>
            publication.platform === "Medium"
    )
);

console.log("PASS: Platform filtering");

/* Citation generation */

for (const publication of publications) {

    const citation = formatCitation(publication);

    assert.ok(
        citation.includes(publication.title)
    );

    assert.ok(
        citation.includes(publication.url)
    );

}

console.log("PASS: Reference generation");

console.table(
    getResearchStatistics()
);

console.log("\nALL RESEARCH TESTS PASSED\n");