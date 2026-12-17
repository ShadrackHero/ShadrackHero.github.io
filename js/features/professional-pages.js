
import {

    getEducation,
    getExperience,
    getCertifications,
    getCertificationCategories,
    queryCertifications

} from "../services/professional-service.js";

import {

    renderEducation,
    renderExperience,
    renderCertifications

} from "../components/professional-card.js";

import {

    renderContactPrimary,
    renderContactPlatforms

} from "../components/contact-card.js";

import {

    renderProfileCard

} from "../components/profile-card.js";

import {

    renderTechnologyEcosystem

} from "../components/technology-card.js";

import {

    escapeHtml

} from "../utils/helpers.js";


export function initProfessionalPages() {

    const page = document.body.dataset.page;

    if (page === "contact") {

        renderProfileCard(

            document.querySelector("#contact-profile")

        );

        renderContactPrimary(

            document.querySelector("#contact-primary")

        );

        renderContactPlatforms(

            document.querySelector("#contact-platforms")

        );

    }

    if (page === "about") {

        renderProfileCard(
            document.querySelector("#about-profile")
        );

        renderTechnologyEcosystem(
            document.querySelector("#about-technology")
        );

    }


    if (page === "education") {

        renderEducation(

            document.querySelector("#academic-grid"),

            getEducation()

        );

    }


    if (page === "experience") {

        renderExperience(

            document.querySelector("#career-timeline"),

            getExperience()

        );

    }


    if (page === "certifications") {

        initCredentialLibrary();

    }

}


function initCredentialLibrary() {

    const grid = document.querySelector(
        "#credential-grid"
    );

    const search = document.querySelector(
        "#credential-search"
    );

    const category = document.querySelector(
        "#credential-category"
    );

    const count = document.querySelector(
        "#credential-count"
    );

    const reset = document.querySelector(
        "#credential-reset"
    );

    if (!grid) return;

    const total = getCertifications().length;

    if (category) {

        category.innerHTML = `

            <option value="All">

                All categories

            </option>

            ${getCertificationCategories()
                .map(value => `

                    <option value="${escapeHtml(value)}">

                        ${escapeHtml(value)}

                    </option>

                `).join("")}

        `;

    }

    function render() {

        const results = queryCertifications({

            query: search?.value || "",

            category: category?.value || "All"

        });

        renderCertifications(grid, results);

        if (count) {

            count.textContent =

                `${results.length} of ${total} credentials`;

        }

    }

    search?.addEventListener("input", render);

    category?.addEventListener("change", render);

    reset?.addEventListener("click", () => {

        if (search) search.value = "";

        if (category) category.value = "All";

        render();

    });

    render();

}
