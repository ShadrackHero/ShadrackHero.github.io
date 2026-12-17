
/* ==========================================
   TECHNICAL ARCHITECTURE COMPONENT
========================================== */

import {
    escapeHtml
} from "../utils/helpers.js";

export function renderProjectArchitecture(
    container,
    architecture = []
) {

    if (!container) return;

    if (!architecture.length) {

        container.innerHTML = `
            <p class="case-muted">
                Technical architecture documentation
                is not yet available.
            </p>
        `;

        return;
    }

    container.innerHTML = `

        <ol class="architecture-flow">

            ${architecture.map((stage, index) => `

                <li class="architecture-stage">

                    <span class="architecture-index">

                        ${String(index + 1).padStart(2, "0")}

                    </span>

                    <div class="architecture-node">

                        <h3>
                            ${escapeHtml(stage.title)}
                        </h3>

                        <p>
                            ${escapeHtml(stage.description)}
                        </p>

                    </div>

                </li>

            `).join("")}

        </ol>

    `;
}