
/* ==========================================
   AUTOMATED PORTFOLIO DATA TESTS
========================================== */

import assert from "node:assert/strict";

import { projects } from "../data/projects.js";

import {
    technologies
} from "../data/technologies.js";

import {
    publications
} from "../data/publications.js";

import {
    validateProjects
} from "../js/utils/validators.js";

import {
    getAllProjects,
    getProjectBySlug,
    getRelatedProjects,
    queryProjects
} from "../js/services/project-service.js";

import {
    getPortfolioStatistics
} from "../js/services/portfolio-service.js";

console.log("\nPORTFOLIO DATA VALIDATION\n");

// Test 1 — Catalogue integrity

const validation = validateProjects(projects);

assert.equal(
    validation.valid,
    true,
    validation.errors.join("\n")
);

console.log("PASS: Project catalogue validation");

// Test 2 — Project retrieval

assert.equal(
    getAllProjects().length,
    projects.length
);

console.log("PASS: Project retrieval");

// Test 3 — Unique technology identifiers

assert.equal(
    new Set(
        technologies.map(tool => tool.id)
    ).size,
    technologies.length
);

console.log("PASS: Unique technology identifiers");

// Test 4 — Registered project technologies

const registeredTools = new Set(
    technologies.map(tool => tool.name.toLowerCase())
);

projects.forEach(project => {

    project.tools.forEach(tool => {

        assert.ok(
            registeredTools.has(tool.toLowerCase()),
            `Unregistered technology: ${tool}`
        );
    });
});

console.log("PASS: Project technology integrity");

// Test 5 — Slug lookup

assert.ok(
    getProjectBySlug("orderflow")
);

assert.equal(
    getProjectBySlug("nonexistent-project"),
    null
);

console.log("PASS: Project slug lookup");

// Test 6 — Category filtering

assert.ok(
    queryProjects({
        category: "Research"
    }).every(project =>
        project.category === "Research"
    )
);

console.log("PASS: Category filtering");

// Test 7 — Technology filtering

assert.ok(
    queryProjects({
        technology: "PostgreSQL"
    }).every(project =>
        project.tools.includes("PostgreSQL")
    )
);

console.log("PASS: Technology filtering");

// Test 8 — Search functionality

assert.ok(
    queryProjects({
        query: "transaction rollback"
    }).some(project =>
        project.slug === "orderflow"
    )
);

console.log("PASS: Metadata search");

// Test 9 — Related project integrity

projects.forEach(project => {

    assert.equal(
        getRelatedProjects(project.slug).length,
        project.relatedProjects.length
    );
});

console.log("PASS: Related project integrity");

// Test 10 — Publication integrity

publications.forEach(publication => {

    assert.ok(
        getProjectBySlug(publication.projectSlug)
    );
});

console.log("PASS: Publication integrity");

// Test 11 — Portfolio statistics

const statistics = getPortfolioStatistics();

assert.equal(
    statistics.totalProjects,
    projects.length
);

assert.equal(
    statistics.publications,
    publications.length
);

console.log("PASS: Portfolio statistics");

// Documentation report

console.log("\nDocumentation warnings:");

validation.warnings.forEach(warning => {

    console.log(`- ${warning}`);
});

console.table(statistics);

console.log("\nALL DATA TESTS PASSED\n");