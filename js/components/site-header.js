
import { navigation } from "../../data/navigation.js";

import { profile } from "../../data/profile.js";

import {
    escapeHtml,
    assetUrl
} from "../utils/helpers.js";


export function renderSiteHeader() {

    const header = document.querySelector(
        "[data-site-header]"
    );

    if (!header) return;

    const currentPage =
        document.body.dataset.page || "home";

    const activePage =
        currentPage === "case-study"
            ? "projects"
            : currentPage;

    header.classList.add("site-header");

    header.innerHTML = `

        <div class="container nav">

            <a
                class="brand"
                href="${escapeHtml(assetUrl("index.html"))}"
                aria-label="${escapeHtml(profile.name)}, home"
            >

                <span class="brand-mark">

                    ${escapeHtml(profile.initials)}

                </span>

                <span class="brand-name">

                    ${escapeHtml(profile.name.toUpperCase())}

                </span>

            </a>

            <nav
                class="nav-links"
                id="nav-links"
                aria-label="Main navigation"
            >

                ${navigation.map(item => `

                    <a
                        href="${escapeHtml(assetUrl(item.path))}"

                        ${item.id === activePage
                            ? 'class="active" aria-current="page"'
                            : ""}
                    >

                        ${escapeHtml(item.label)}

                    </a>

                `).join("")}

            </nav>

            <div class="nav-actions">

                <button
                    class="theme-toggle"
                    id="theme-toggle"
                    type="button"
                    aria-label="Switch theme"
                    title="Toggle theme"
                ></button>

                <button
                    class="menu-toggle"
                    id="menu-toggle"
                    type="button"
                    aria-label="Open navigation"
                    aria-expanded="false"
                    aria-controls="nav-links"
                >
                    &#9776;
                </button>

            </div>

        </div>

    `;

}
