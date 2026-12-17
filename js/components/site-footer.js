
import {
    navigation,
    footerNavigation
} from "../../data/navigation.js";

import { profile } from "../../data/profile.js";

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";


export function renderSiteFooter() {

    const footer = document.querySelector(
        "[data-site-footer]"
    );

    if (!footer) return;

    footer.classList.add("site-footer");

    const socials = [

        ["GitHub", profile.socials.github],

        ["LinkedIn", profile.socials.linkedin],

        ["Kaggle", profile.socials.kaggle],

        ["Medium", profile.socials.medium]

    ];

    footer.innerHTML = `

        <div class="container">

            <div class="footer-grid">

                <div class="footer-brand">

                    <h3>

                        ${escapeHtml(profile.name)}

                    </h3>

                    <p>

                        ${escapeHtml(profile.headline)}

                    </p>

                    <a
                        class="text-link"
                        href="${escapeHtml(assetUrl(profile.assets.cv))}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        View professional CV ↗

                    </a>

                </div>

                ${footerNavigation.map(group => `

                    <div class="footer-column">

                        <h4>${escapeHtml(group.title)}</h4>

                        ${group.links.map(id => {

                            const item = navigation.find(
                                entry => entry.id === id
                            );

                            if (!item) return "";

                            return `

                                <a href="${escapeHtml(assetUrl(item.path))}">

                                    ${escapeHtml(item.label)}

                                </a>

                            `;

                        }).join("")}

                        ${group.title === "Connect"

                            ? socials.map(([label, url]) => {

                                const validUrl = safeUrl(url);

                                if (!validUrl) return "";

                                return `

                                    <a
                                        href="${escapeHtml(validUrl)}"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >

                                        ${escapeHtml(label)} ↗

                                    </a>

                                `;

                            }).join("")

                            : ""}

                    </div>

                `).join("")}

            </div>

            <div class="footer-bottom">

                <span>

                    © ${new Date().getFullYear()}
                    ${escapeHtml(profile.name)}
                    · South Africa

                </span>

                <a href="#top">

                    Back to top ↑

                </a>

            </div>

        </div>

    `;

}
