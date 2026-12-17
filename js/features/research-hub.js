
/* ==========================================
   RESEARCH HUB CONTROLLER
========================================== */

import {
    researchProfile
} from "../../data/research.js";

import {
    getResearchStatistics,
    getResearchInterests,
    getResearchPublications,
    getPublicationPlatforms,
    getOngoingResearch,
    queryPublications
} from "../services/research-service.js";

import {
    renderResearchInterests,
    renderResearchPublications,
    renderOngoingResearch
} from "../components/research-card.js";

import {
    escapeHtml
} from "../utils/helpers.js";


export function initResearchHub() {

    const page = document.querySelector(
        '[data-page="research"]'
    );

    if (!page) return;


    const elements = {

        summary:
            document.querySelector("#research-summary"),

        interests:
            document.querySelector("#research-interests"),

        publications:
            document.querySelector("#research-publications"),

        ongoing:
            document.querySelector("#ongoing-research"),

        philosophy:
            document.querySelector("#research-philosophy"),

        search:
            document.querySelector("#research-search"),

        platform:
            document.querySelector("#research-platform"),

        reset:
            document.querySelector("#research-reset"),

        count:
            document.querySelector("#research-count")

    };


    const statistics = getResearchStatistics();

    const totalPublications =
        getResearchPublications().length;

    const platforms =
        getPublicationPlatforms();


    const params = new URLSearchParams(
        window.location.search
    );


    const state = {

        query: params.get("q") || "",

        platform: params.get("platform") || "All"

    };


    if (!["All", ...platforms].includes(state.platform)) {

        state.platform = "All";

    }


    /* Dynamic research statistics */

    if (elements.summary) {

        const metrics = [

            [statistics.researchProjects, "Research projects"],

            [statistics.publications, "Public research outputs"],

            [statistics.ongoingStudies, "Ongoing studies"],

            [statistics.researchInterests, "Research interests"]

        ];

        elements.summary.innerHTML = metrics.map(
            ([value, label]) => `

                <article class="library-stat">

                    <strong>

                        ${String(value).padStart(2, "0")}

                    </strong>

                    <span>${escapeHtml(label)}</span>

                </article>

            `
        ).join("");

    }


    /* Research philosophy */

    if (elements.philosophy) {

        elements.philosophy.textContent =
            researchProfile.philosophy;

    }


    /* Research interests */

    renderResearchInterests(

        elements.interests,

        getResearchInterests()

    );


    /* Ongoing research */

    renderOngoingResearch(

        elements.ongoing,

        getOngoingResearch()

    );


    /* Publication platform options */

    if (elements.platform) {

        elements.platform.innerHTML = `

            <option value="All">

                All platforms

            </option>

            ${platforms.map(platform => `

                <option value="${escapeHtml(platform)}">

                    ${escapeHtml(platform)}

                </option>

            `).join("")}

        `;

        elements.platform.value = state.platform;

    }


    if (elements.search) {

        elements.search.value = state.query;

    }


    /* Publication search */

    function render() {

        const results = queryPublications(state);

        renderResearchPublications(
            elements.publications,
            results
        );

        if (elements.count) {

            elements.count.textContent =
                `${results.length} of ${totalPublications} research outputs`;

        }

    }


    /* Shareable publication filters */

    function updateUrl() {

        const url = new URL(window.location.href);

        url.searchParams.delete("q");

        url.searchParams.delete("platform");

        if (state.query.trim()) {

            url.searchParams.set(
                "q",
                state.query.trim()
            );

        }

        if (state.platform !== "All") {

            url.searchParams.set(
                "platform",
                state.platform
            );

        }

        window.history.replaceState(
            window.history.state,
            "",
            url
        );

    }


    elements.search?.addEventListener(
        "input",
        event => {

            state.query = event.target.value;

            render();

            updateUrl();

        }
    );


    elements.platform?.addEventListener(
        "change",
        event => {

            state.platform = event.target.value;

            render();

            updateUrl();

        }
    );


    elements.reset?.addEventListener("click", () => {

        state.query = "";

        state.platform = "All";

        if (elements.search) {

            elements.search.value = "";

        }

        if (elements.platform) {

            elements.platform.value = "All";

        }

        render();

        updateUrl();

    });


    render();

    updateUrl();

}
