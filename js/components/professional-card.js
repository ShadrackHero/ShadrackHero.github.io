
import {

    escapeHtml,
    assetUrl

} from "../utils/helpers.js";

import {

    formatProfessionalDate

} from "../services/professional-service.js";


function renderTags(items = []) {

    return `

        <div class="tag-list">

            ${items.map(item => `

                <span class="tag">

                    ${escapeHtml(item)}

                </span>

            `).join("")}

        </div>

    `;

}


export function renderEducation(container, items) {

    if (!container) return;

    container.innerHTML = items.map(item => `

        <article class="academic-card">

            <div class="professional-card-meta">

                <span class="professional-reference">

                    ${escapeHtml(item.id)}

                </span>

                <span class="badge ${
                    item.status === "Completed"
                        ? "badge-completed"
                        : "badge-progress"
                }">

                    ${escapeHtml(item.status)}

                </span>

            </div>

            <h3>

                ${escapeHtml(item.qualification)}

            </h3>

            <p class="professional-organization">

                ${escapeHtml(item.institution)}

            </p>

            <p>

                ${escapeHtml(item.discipline)}

            </p>

            <span class="professional-date">

                ${escapeHtml(
                    item.year ??
                    (item.status === "In progress"
                        ? "Currently in progress"
                        : "Year not specified")
                )}

            </span>

        </article>

    `).join("");

}


export function renderExperience(container, items) {

    if (!container) return;

    container.innerHTML = items.map(item => `

        <article class="career-timeline-item">

            <div class="career-timeline-marker"></div>

            <div class="career-card">

                <div class="professional-card-meta">

                    <span class="professional-reference">

                        ${escapeHtml(item.id)}

                    </span>

                    <span class="badge badge-neutral">

                        ${escapeHtml(item.type)}

                    </span>

                </div>

                <p class="professional-date">

                    ${escapeHtml(
                        formatProfessionalDate(item.startDate)
                    )}

                    –

                    ${escapeHtml(
                        item.endDate
                            ? formatProfessionalDate(item.endDate)
                            : "Present"
                    )}

                </p>

                <h3>${escapeHtml(item.role)}</h3>

                <p class="professional-organization">

                    ${escapeHtml(item.organization)}

                </p>

                <p>${escapeHtml(item.description)}</p>

                <ul class="case-list">

                    ${(item.responsibilities ?? [])
                        .map(task => `

                            <li>${escapeHtml(task)}</li>

                        `).join("")}

                </ul>

                ${renderTags(item.tools)}

            </div>

        </article>

    `).join("");

}


export function renderCertifications(container, items) {

    if (!container) return;

    if (!items.length) {

        container.innerHTML = `

            <div class="empty-state">

                <h3>No matching credentials</h3>

                <p>Try another category or search term.</p>

            </div>

        `;

        return;

    }

    container.innerHTML = items.map(item => {

        const credential = assetUrl(item.credential);

        return `

            <article class="credential-card">

                <div class="professional-card-meta">

                    <span class="professional-reference">

                        ${escapeHtml(item.id)}

                    </span>

                    <span class="badge badge-neutral">

                        ${escapeHtml(item.category)}

                    </span>

                </div>

                <h3>${escapeHtml(item.title)}</h3>

                <p class="professional-organization">

                    ${escapeHtml(item.issuer)}

                </p>

                <p class="professional-date">

                    ${escapeHtml(
                        formatProfessionalDate(item.date)
                    )}

                </p>

                <p>${escapeHtml(item.type)}</p>

                ${item.credentialId ? `

                    <p class="credential-reference">

                        Credential ID:
                        ${escapeHtml(item.credentialId)}

                    </p>

                ` : ""}

                ${credential ? `

                    <a
                        class="button button-outline"
                        href="${escapeHtml(credential)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        View credential ↗

                    </a>

                ` : `

                    <p class="case-muted">

                        Online credential link not available.

                    </p>

                `}

            </article>

        `;

    }).join("");

}
