
/* ==========================================
   SHADRECK NGOMANE
   PORTFOLIO DOCUMENTATION INTELLIGENCE

   Phase 11 — Analytical Credibility
========================================== */

import { projects } from "../../data/projects.js";

import { caseStudies } from "../../data/case-studies.js";

import { safeUrl } from "../utils/helpers.js";

import { canAssessDocumentation, isRestrictedProject, isEmbargoedProject } from "./disclosure-service.js";
/* ==========================================
   DOCUMENTATION ASSESSMENT FRAMEWORK
========================================== */

export const DOCUMENTATION_CRITERIA = Object.freeze([

    {
        id: "problem",
        label: "Problem definition",
        weight: 10
    },

    {
        id: "provenance",
        label: "Data provenance",
        weight: 15
    },

    {
        id: "methodology",
        label: "Methodology",
        weight: 20
    },

    {
        id: "architecture",
        label: "Technical architecture",
        weight: 10
    },

    {
        id: "findings",
        label: "Analytical findings",
        weight: 15
    },

    {
        id: "limitations",
        label: "Assumptions and limitations",
        weight: 10
    },

    {
        id: "reproducibility",
        label: "Reproducibility",
        weight: 15
    },

    {
        id: "resources",
        label: "Supporting resources",
        weight: 5
    }

].map(item => Object.freeze(item)));


/* ==========================================
   DOCUMENTATION UTILITIES
========================================== */

function hasText(value) {

    return typeof value === "string" &&
        value.trim().length > 0;

}


function hasTextEntries(items) {

    return Array.isArray(items) &&

        items.some(item => hasText(item));

}


function hasArchitecture(items) {

    return Array.isArray(items) &&

        items.some(item => {

            if (hasText(item)) return true;

            if (
                item &&
                typeof item === "object"
            ) {

                return Object.values(item)
                    .some(hasText);

            }

            return false;

        });

}


function hasSupportingResources(project) {

    return [

        project.repo,
        project.article,
        project.kaggle,
        project.demo

    ].some(value => {

        return Boolean(safeUrl(value));

    });

}


/* ==========================================
   PROJECT DOCUMENTATION ASSESSMENT
========================================== */

export function assessProjectDocumentation(project) {

    if (!project || !project.slug) {
        throw new TypeError(
            "A valid project is required."
        );
    }

    if (!canAssessDocumentation(project)) {

        throw new Error(

            `${project.id}: Full documentation assessment is not applicable.`

        );

    }

    const details =
        caseStudies[project.slug] ?? {};

    const checks = {

        problem:

            hasText(project.description) &&
            hasText(project.objective),

        provenance:

            hasTextEntries(
                project.dataSources
            ),

        methodology:

            hasTextEntries(
                project.methodology
            ),

        architecture:

            hasArchitecture(
                details.architecture
            ) &&

            hasTextEntries(
                details.highlights
            ),

        findings:

            hasTextEntries(
                details.findings
            ),

        limitations:

            hasTextEntries(
                project.limitations
            ),

        reproducibility:

            hasTextEntries(
                details.reproducibility
            ),

        resources:

            hasSupportingResources(project)

    };


    const criteria = DOCUMENTATION_CRITERIA.map(
        criterion => {

            const documented =
                Boolean(checks[criterion.id]);

            return {

                ...criterion,

                documented,

                earned: documented
                    ? criterion.weight
                    : 0

            };

        }
    );


    const score = criteria.reduce(

        (total, criterion) =>

            total + criterion.earned,

        0

    );


    const missing = criteria.filter(

        criterion => !criterion.documented

    );


    return {

        id: project.id,

        slug: project.slug,

        title: project.shortTitle || project.title,

        category: project.category,

        score,

        documentedCriteria:

            criteria.length - missing.length,

        totalCriteria:

            criteria.length,

        coverageComplete:

            missing.length === 0,

        missing,

        criteria

    };

}


/* ==========================================
   PORTFOLIO-WIDE DOCUMENTATION AUDIT
========================================== */

export function getDocumentationAudit() {

    return projects

        .filter(canAssessDocumentation)

        .map(project =>

            assessProjectDocumentation(project)

        )

        .sort((a, b) =>

            a.score - b.score ||

            String(a.id).localeCompare(
                String(b.id)
            )

        );

}


/* ==========================================
   DOCUMENTATION STATISTICS
========================================== */

export function getDocumentationStatistics() {

    const audit = getDocumentationAudit();

    const totalProjects = audit.length;

    const totalScore = audit.reduce(

        (total, project) =>

            total + project.score,

        0

    );

    const completedProjects = audit.filter(

        project => project.coverageComplete

    ).length;


    return {

        totalProjects,

        averageCoverage: totalProjects

            ? Number(
                (totalScore / totalProjects)
                    .toFixed(2)
            )

            : 0,

        completedProjects,

        incompleteProjects:

            totalProjects - completedProjects,

        lowestCoverage: totalProjects

            ? Math.min(
                ...audit.map(item => item.score)
            )

            : 0,

        highestCoverage: totalProjects

            ? Math.max(
                ...audit.map(item => item.score)
            )

            : 0,

        missingDocumentation:

            audit.reduce(

                (total, project) =>

                    total + project.missing.length,

                0

            )

    };

}


/* ==========================================
   CRITERION-LEVEL GAP ANALYSIS
========================================== */

export function getDocumentationGaps() {

    const audit = getDocumentationAudit();

    return DOCUMENTATION_CRITERIA.map(
        criterion => {

            const affected = audit.filter(

                project =>

                    project.missing.some(
                        item =>
                            item.id === criterion.id
                    )

            );

            return {

                id: criterion.id,

                criterion: criterion.label,

                weight: criterion.weight,

                documented:

                    audit.length - affected.length,

                missing:

                    affected.length,

                affectedProjects:

                    affected.map(project =>
                        project.id
                    )

            };

        }
    ).sort((a, b) =>

        b.missing - a.missing ||

        b.weight - a.weight

    );

}

export function getDisclosureStatistics() {

    return {

        totalProjects:

            projects.length,

        publiclyAssessable:

            projects.filter(
                canAssessDocumentation
            ).length,

        restrictedResearch:

            projects.filter(
                isRestrictedProject
            ).length,

        embargoedOrUnclassified:

            projects.filter(
                isEmbargoedProject
            ).length

    };

}