
/* ==========================================
   PORTFOLIO INTELLIGENCE SERVICE
========================================== */

import { projects } from "../../data/projects.js";
import { technologies } from "../../data/technologies.js";
import { publications } from "../../data/publications.js";
import { education } from "../../data/education.js";
import { experience } from "../../data/experience.js";
import { certifications } from "../../data/certifications.js";

export function getPortfolioStatistics() {

    return {

        totalProjects: projects.length,

        featuredProjects:
            projects.filter(project => project.featured).length,

        researchProjects:
            projects.filter(project =>
                project.category === "Research"
            ).length,

        analyticsProjects:
            projects.filter(project =>
                project.category === "Analytics"
            ).length,

        engineeringProjects:
            projects.filter(project =>
                project.category === "Data Engineering"
            ).length,

        fullStackProjects:
            projects.filter(project =>
                project.category === "Full-Stack Development"
            ).length,

        publications: publications.length,

        technologies: technologies.length,

        qualifications: education.length,

        completedQualifications:
            education.filter(item =>
                item.status === "Completed"
            ).length,

        experienceEntries: experience.length,

        certifications: certifications.length,

        domains:
            new Set(
                projects.map(project => project.domain)
            ).size
    };
}

export function getCategoryDistribution() {

    const distribution = {};

    projects.forEach(project => {

        distribution[project.category] =
            (distribution[project.category] ?? 0) + 1;
    });

    return Object.entries(distribution).map(
        ([category, count]) => ({
            category,
            count
        })
    );
}

export function getTechnologyUsage() {

    const usage = {};

    projects.forEach(project => {

        const uniqueTools = new Set(project.tools);

        uniqueTools.forEach(tool => {

            usage[tool] =
                (usage[tool] ?? 0) + 1;
        });
    });

    return Object.entries(usage)
        .map(([technology, count]) => ({
            technology,
            count
        }))
        .sort((a, b) =>
            b.count - a.count ||
            a.technology.localeCompare(b.technology)
        );
}