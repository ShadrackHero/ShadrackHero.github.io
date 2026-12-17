
import assert from "node:assert/strict";

import {
    existsSync,
    readFileSync
} from "node:fs";

import { projects } from "../data/projects.js";

import {
    caseStudies
} from "../data/case-studies.js";

console.log("\nCASE STUDY VALIDATION\n");

const slugs = new Set(
    projects.map(project => project.slug)
);

for (const project of projects) {

    const path = new URL(
        `../pages/projects/${project.slug}.html`,
        import.meta.url
    );

    assert.ok(
        existsSync(path),
        `Missing case study page: ${project.slug}`
    );

    const html = readFileSync(path, "utf8");

    assert.ok(
        html.includes('data-page="case-study"'),
        `Invalid page type: ${project.slug}`
    );

    assert.ok(
        html.includes(`data-project="${project.slug}"`),
        `Incorrect project slug: ${project.slug}`
    );

    assert.ok(
        html.includes('id="case-study-root"'),
        `Missing rendering container: ${project.slug}`
    );

    assert.ok(
        html.includes("../../js/main.js"),
        `Missing application script: ${project.slug}`
    );

    const details = caseStudies[project.slug];

    assert.ok(
        details,
        `Missing technical metadata: ${project.slug}`
    );

    assert.ok(
        Array.isArray(details.architecture) &&
        details.architecture.length > 0,
        `Missing architecture: ${project.slug}`
    );

    console.log(`PASS: ${project.shortTitle}`);
}

for (const slug of Object.keys(caseStudies)) {

    assert.ok(
        slugs.has(slug),
        `Orphaned case study metadata: ${slug}`
    );
}

console.log(
    `\nALL ${projects.length} CASE STUDIES PASSED\n`
);