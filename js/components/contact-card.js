
/* ==========================================
   PROFESSIONAL CONTACT COMPONENT
========================================== */

import { profile } from "../../data/profile.js";

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

/* ==========================================
   PRIMARY CONTACT INFORMATION
========================================== */

export function renderContactPrimary(container) {

    if (!container) return;

    const email = profile.contact?.email || "";

    const emailLink = email
        ? `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`
        : "";

    const cv = assetUrl(profile.assets?.cv);

    const linkedin = safeUrl(profile.socials?.linkedin);

    const location = [

        profile.location?.city,
        profile.location?.country

    ].filter(Boolean).join(", ");

    const workModes =
        profile.availability?.workModes ?? [];

    container.innerHTML = `

        <article class="contact-card contact-primary-card">

            ${profile.availability?.openToWork ? `

                <div class="contact-availability">

                    <span class="contact-status-dot"></span>

                    Open to professional opportunities

                </div>

            ` : ""}

            <span class="contact-reference">

                PRIMARY CONTACT CHANNEL

            </span>

            <h3>Email me directly.</h3>

            ${email ? `

                <a
                    class="contact-email"
                    href="${escapeHtml(emailLink)}"
                >

                    ${escapeHtml(email)}

                </a>

                <div class="professional-actions">

                    <a
                        class="button button-primary"
                        href="${escapeHtml(emailLink)}"
                    >

                        Send email &#8599;

                    </a>

                    <button
                        class="button button-outline"
                        id="copy-contact-email"
                        type="button"
                    >

                        Copy email

                    </button>

                </div>

                <p
                    id="contact-copy-status"
                    class="contact-copy-status"
                    role="status"
                    aria-live="polite"
                ></p>

            ` : ""}

            <div class="contact-divider"></div>

            <dl class="contact-details">

                <div>

                    <dt>Location</dt>

                    <dd>${escapeHtml(location)}</dd>

                </div>

                <div>

                    <dt>Working arrangements</dt>

                    <dd>

                        ${escapeHtml(
                            workModes.join(" / ") ||
                            "Contact for details"
                        )}

                    </dd>

                </div>

                <div>

                    <dt>Professional focus</dt>

                    <dd>

                        ${escapeHtml(profile.headline)}

                    </dd>

                </div>

            </dl>

            <div class="professional-actions">

                ${cv ? `

                    <a
                        class="button button-outline"
                        href="${escapeHtml(cv)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        View professional CV &#8599;

                    </a>

                ` : ""}

                ${linkedin ? `

                    <a
                        class="button button-outline"
                        href="${escapeHtml(linkedin)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Connect on LinkedIn &#8599;

                    </a>

                ` : ""}

            </div>

        </article>

    `;

    initCopyEmail(container, email);

}

/* ==========================================
   COPY EMAIL
========================================== */

function initCopyEmail(container, email) {

    const button = container.querySelector(
        "#copy-contact-email"
    );

    const status = container.querySelector(
        "#contact-copy-status"
    );

    if (!button || !email) return;

    let resetTimer;

    button.addEventListener("click", async () => {

        window.clearTimeout(resetTimer);

        try {

            await navigator.clipboard.writeText(email);

            button.textContent = "Copied!";

            if (status) {

                status.textContent =
                    "Email address copied to clipboard.";

            }

        } catch {

            button.textContent = "Copy email";

            if (status) {

                status.textContent =
                    "Unable to copy automatically. Please copy the displayed email address manually.";

            }

        }

        resetTimer = window.setTimeout(() => {

            button.textContent = "Copy email";

            if (status) {

                status.textContent = "";

            }

        }, 4000);

    });

}

/* ==========================================
   PROFESSIONAL PLATFORMS
========================================== */

export function renderContactPlatforms(container) {

    if (!container) return;

    const platforms = [

        {
            name: "LinkedIn",

            reference: "IN",

            category: "Professional Network",

            description:
                "Professional connections, career development and industry engagement.",

            action: "Connect on LinkedIn",

            url: profile.socials?.linkedin
        },

        {
            name: "GitHub",

            reference: "GH",

            category: "Technical Repository",

            description:
                "Source code, data pipelines, analytical projects and technical documentation.",

            action: "Explore repositories",

            url: profile.socials?.github
        },

        {
            name: "Kaggle",

            reference: "KG",

            category: "Computational Analytics",

            description:
                "Analytical notebooks, data investigations and machine learning experiments.",

            action: "Explore Kaggle notebooks",

            url: profile.socials?.kaggle
        },

        {
            name: "Medium",

            reference: "MD",

            category: "Technical Writing",

            description:
                "Articles and discussions exploring data, mathematics, technology and research.",

            action: "Read articles",

            url: profile.socials?.medium
        }

    ];

    container.innerHTML = platforms.map(item => {

        const url = safeUrl(item.url);

        if (!url) return "";

        return `

            <article class="contact-card platform-card">

                <div class="platform-header">

                    <span
                        class="platform-mark"
                        aria-hidden="true"
                    >

                        ${escapeHtml(item.reference)}

                    </span>

                    <span class="contact-reference">

                        ${escapeHtml(item.category)}

                    </span>

                </div>

                <h3>${escapeHtml(item.name)}</h3>

                <p>${escapeHtml(item.description)}</p>

                <a
                    class="text-link platform-link"
                    href="${escapeHtml(url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    ${escapeHtml(item.action)} &#8599;

                </a>

            </article>

        `;

    }).join("");

}