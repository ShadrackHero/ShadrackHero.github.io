
/* ==========================================
   PORTFOLIO DATA QUALITY VALIDATION
========================================== */

const REQUIRED_FIELDS = [
    "id",
    "slug",
    "title",
    "shortTitle",
    "category",
    "domain",
    "status",
    "description",
    "objective",
    "tools",
    "featured"
];

const ARRAY_FIELDS = [
    "tools",
    "methodology",
    "dataSources",
    "metrics",
    "deliverables",
    "limitations",
    "gallery",
    "relatedProjects"
];

const ALLOWED_CATEGORIES = [
    "Analytics",
    "Research",
    "Data Engineering",
    "Full-Stack Development"
];

export function validateProjects(projects) {

    const errors = [];
    const warnings = [];

    const ids = new Set();
    const slugs = new Set();

    if (!Array.isArray(projects)) {

        return {
            valid: false,
            errors: ["Project catalogue must be an array."],
            warnings: []
        };
    }

    projects.forEach((project, index) => {

        const reference =
            project.id || `Project ${index + 1}`;

        REQUIRED_FIELDS.forEach(field => {

            const value = project[field];

            if (
                value === undefined ||
                value === null ||
                value === ""
            ) {

                errors.push(
                    `${reference}: Missing field '${field}'.`
                );
            }
        });

        if (ids.has(project.id)) {

            errors.push(
                `${reference}: Duplicate project ID.`
            );
        }

        ids.add(project.id);

        if (slugs.has(project.slug)) {

            errors.push(
                `${reference}: Duplicate project slug.`
            );
        }

        slugs.add(project.slug);

        if (
            !/^[a-z0-9]+(?:-[a-z0-9]+)*$/
                .test(project.slug ?? "")
        ) {

            errors.push(
                `${reference}: Invalid URL slug.`
            );
        }

        if (
            !ALLOWED_CATEGORIES.includes(project.category)
        ) {

            errors.push(
                `${reference}: Invalid project category.`
            );
        }

        ARRAY_FIELDS.forEach(field => {

            if (!Array.isArray(project[field])) {

                errors.push(
                    `${reference}: '${field}' must be an array.`
                );
            }
        });

        if (typeof project.featured !== "boolean") {

            errors.push(
                `${reference}: Featured must be boolean.`
            );
        }

        if (
            !Array.isArray(project.tools) ||
            project.tools.length === 0
        ) {

            errors.push(
                `${reference}: No technologies defined.`
            );
        }

        if (!project.image) {

            warnings.push(
                `${reference}: No project cover defined.`
            );
        }

        if (!project.dataSources?.length) {

            warnings.push(
                `${reference}: Data sources need documentation.`
            );
        }

        if (!project.limitations?.length) {

            warnings.push(
                `${reference}: Limitations need documentation.`
            );
        }

        if (
            !project.repo &&
            !project.article &&
            !project.kaggle &&
            !project.demo
        ) {

            warnings.push(
                `${reference}: No external project links.`
            );
        }
    });

    projects.forEach(project => {

        const related = Array.isArray(project.relatedProjects)
            ? project.relatedProjects
            : [];

        related.forEach(slug => {

            if (!slugs.has(slug)) {

                errors.push(
                    `${project.id}: Unknown related project '${slug}'.`
                );
            }

            if (slug === project.slug) {

                errors.push(
                    `${project.id}: Project references itself.`
                );
            }
        });
    });

    return {

        valid: errors.length === 0,

        errors,

        warnings
    };
}