
/* ==========================================
   PORTFOLIO DOCUMENTATION DIAGNOSTICS
========================================== */

import {

    getDocumentationAudit,

    getDocumentationStatistics,

    getDocumentationGaps,

    getDisclosureStatistics

} from "../services/documentation-service.js";

export function reportDocumentationQuality() {

    const audit = getDocumentationAudit();

    const statistics =
        getDocumentationStatistics();

    const gaps = getDocumentationGaps();

    console.groupCollapsed(

        "[Portfolio] Documentation coverage report"

    );

    console.info(
        "Documentation coverage only. " +
        "This report does not establish " +
        "scientific or analytical validity."
    );

    console.table(statistics);

    console.groupCollapsed(

        "[Portfolio] Research disclosure statistics"

    );

    console.table(

        getDisclosureStatistics()

    );

    console.info(

        "Restricted research is intentionally excluded " +

        "from full public documentation assessment."

    );

    console.groupEnd();

    console.table(

        audit.map(project => ({

            ID: project.id,

            Project: project.title,

            Category: project.category,

            Coverage: `${project.score}%`,

            Criteria:

                `${project.documentedCriteria}/` +
                `${project.totalCriteria}`,

            Status: project.coverageComplete

                ? "COMPLETE"

                : "INCOMPLETE"

        }))

    );

    console.groupCollapsed(

        "[Portfolio] Documentation gaps"

    );

    console.table(

        gaps.map(item => ({

            Criterion: item.criterion,

            Weight: `${item.weight}%`,

            Documented: item.documented,

            Missing: item.missing,

            Projects:

                item.affectedProjects.join(", ")

        }))

    );

    console.groupEnd();

    audit.forEach(project => {

        if (project.coverageComplete) return;

        console.groupCollapsed(

            `${project.id} — ${project.title}`

        );

        project.missing.forEach(criterion => {

            console.info(

                `Missing: ${criterion.label} ` +

                `(${criterion.weight}%)`

            );

        });

        console.groupEnd();

    });

    console.groupEnd();

}