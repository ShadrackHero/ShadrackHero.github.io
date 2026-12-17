
/* ==========================================
   PROFESSIONAL PROFILE COMPONENT
========================================== */

import { profile } from "../../data/profile.js";

import {
    escapeHtml,
    assetUrl,
    safeUrl
} from "../utils/helpers.js";

export function renderProfileCard(container) {

    if (!container) return;

    const image = assetUrl(profile.assets.profileImage);

    const socialLinks = [
        ["LinkedIn", profile.socials.linkedin],
        ["GitHub", profile.socials.github],
        ["Kaggle", profile.socials.kaggle],
        ["Medium", profile.socials.medium]
    ];

    container.innerHTML = `

        <article class="profile-card">

            <div class="profile-card-top">

                <span class="profile-label">
                    PROFESSIONAL PROFILE
                </span>

                <span class="profile-reference">
                    SN / ZA
                </span>

            </div>

            <div class="profile-visual">

                <div class="profile-orbit orbit-one"></div>
                <div class="profile-orbit orbit-two"></div>

                <div class="profile-avatar">

                    <span class="profile-initials">
                        ${escapeHtml(profile.initials)}
                    </span>

                    ${image ? `
                        <img
                            src="${escapeHtml(image)}"
                            alt="${escapeHtml(profile.name)}"
                            class="profile-image"
                        >
                    ` : ""}

                </div>

            </div>

            <div class="profile-information">

                <h2>${escapeHtml(profile.name)}</h2>

                <p>${escapeHtml(profile.headline)}</p>

                <span class="profile-location">
                    ${escapeHtml(profile.location.city)},
                    ${escapeHtml(profile.location.country)}
                </span>

                ${profile.availability.openToWork ? `
                    <div class="availability-status">
                        <span class="status-dot"></span>
                        Open to opportunities
                    </div>
                ` : ""}

            </div>

            <div class="profile-socials">

                ${socialLinks.map(([label, url]) => {

                    const validUrl = safeUrl(url);

                    return validUrl ? `
                        <a
                            href="${escapeHtml(validUrl)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            ${escapeHtml(label)} ↗
                        </a>
                    ` : "";

                }).join("")}

            </div>

        </article>
    `;

    const profileImage =
        container.querySelector(".profile-image");

    if (profileImage) {

        const fallback = () => {
            profileImage.hidden = true;
        };

        profileImage.addEventListener("error", fallback);

        if (
            profileImage.complete &&
            profileImage.naturalWidth === 0
        ) {
            fallback();
        }
    }
}