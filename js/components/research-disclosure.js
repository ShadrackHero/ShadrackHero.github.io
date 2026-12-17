
/* ==========================================
   RESEARCH DISCLOSURE COMPONENT
========================================== */

import {

    isPublicProject,

    isRestrictedProject,

    getDisclosurePolicy,

    getDisclosureNotice

} from "../services/disclosure-service.js";

import {

    escapeHtml

} from "../utils/helpers.js";


export function renderResearchDisclosure(project) {

    if (isPublicProject(project)) {

        return "";

    }

    const policy = getDisclosurePolicy(project);

    const notice = getDisclosureNotice(project);

    const status = isRestrictedProject(project)

        ? "Restricted academic research"

        : "Unavailable for public disclosure";


    return `

        <aside
            class="research-disclosure"
            aria-label="Research disclosure policy"
        >

            <div class="research-disclosure-header">

                <span
                    class="research-disclosure-label"
                >

                    ${escapeHtml(status)}

                </span>

            </div>

            <h3>

                ${escapeHtml(policy.label)}

            </h3>

            <p>

                ${escapeHtml(notice)}

            </p>

        </aside>

    `;

}
