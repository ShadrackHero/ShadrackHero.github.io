
/* ==========================================
   SHADRECK NGOMANE
   RESEARCH DISCLOSURE SERVICE

   Phase 11 — Academic Integrity
========================================== */


/* ==========================================
   DISCLOSURE CLASSIFICATIONS
========================================== */

export const DISCLOSURE_LEVELS = Object.freeze({

    PUBLIC: "public",

    RESTRICTED: "restricted",

    EMBARGOED: "embargoed"

});


/* ==========================================
   DISCLOSURE POLICIES
========================================== */

const POLICIES = Object.freeze({

    public: Object.freeze({

        label: "Public documentation",

        visible: true,

        detailedDocumentation: true,

        externalResources: true,

        assessDocumentation: true

    }),

    restricted: Object.freeze({

        label: "Restricted research disclosure",

        visible: true,

        detailedDocumentation: false,

        externalResources: false,

        assessDocumentation: false

    }),

    embargoed: Object.freeze({

        label: "Embargoed research",

        visible: false,

        detailedDocumentation: false,

        externalResources: false,

        assessDocumentation: false

    })

});


/* ==========================================
   POLICY RESOLUTION
========================================== */

export function getDisclosureLevel(project) {

    const level = project?.disclosure;

    if (Object.values(DISCLOSURE_LEVELS).includes(level)) {

        return level;

    }

    // Fail closed when classification is missing
    // or invalid.

    return DISCLOSURE_LEVELS.EMBARGOED;

}


export function getDisclosurePolicy(project) {

    const level = getDisclosureLevel(project);

    return POLICIES[level];

}


/* ==========================================
   DISCLOSURE HELPERS
========================================== */

export function isPublicProject(project) {

    return getDisclosureLevel(project) ===
        DISCLOSURE_LEVELS.PUBLIC;

}


export function isRestrictedProject(project) {

    return getDisclosureLevel(project) ===
        DISCLOSURE_LEVELS.RESTRICTED;

}


export function isEmbargoedProject(project) {

    return getDisclosureLevel(project) ===
        DISCLOSURE_LEVELS.EMBARGOED;

}


export function isProjectVisible(project) {

    return getDisclosurePolicy(project).visible;

}


export function canShowDetailedDocumentation(project) {

    return getDisclosurePolicy(project)
        .detailedDocumentation;

}


export function canShowExternalResources(project) {

    return getDisclosurePolicy(project)
        .externalResources;

}


export function canAssessDocumentation(project) {

    return getDisclosurePolicy(project)
        .assessDocumentation;

}


/* ==========================================
   APPROVED PUBLIC PROJECT COLLECTION
========================================== */

export function getVisibleProjects(projects = []) {

    if (!Array.isArray(projects)) {

        return [];

    }

    return projects.filter(isProjectVisible);

}


/* ==========================================
   DISCLOSURE NOTICE
========================================== */

export function getDisclosureNotice(project) {

    if (isPublicProject(project)) {

        return "";

    }

    if (isEmbargoedProject(project)) {

        return "This project is not available for public disclosure.";

    }

    return project?.disclosureNotice ||

        "Detailed research documentation is withheld " +

        "pending approval for public disclosure.";

}
