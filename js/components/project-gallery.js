
/* ==========================================
   PROJECT GALLERY COMPONENT
========================================== */

import {
    escapeHtml,
    assetUrl
} from "../utils/helpers.js";

export function renderProjectGallery(
    container,
    gallery = []
) {

    if (!container) return;

    const images = gallery
        .map(item => ({
            ...item,
            url: assetUrl(item.src)
        }))
        .filter(item => item.url);

    if (!images.length) {

        container.innerHTML = `
            <p class="case-muted">
                Additional project visualisations
                are not yet available.
            </p>
        `;

        return;
    }

    container.innerHTML = `

        <div class="case-gallery-grid">

            ${images.map((image, index) => `

                <figure class="gallery-item">

                    <button
                        type="button"
                        class="gallery-trigger"
                        data-gallery-index="${index}"
                        aria-label="Enlarge ${escapeHtml(image.caption)}"
                    >

                        <img
                            src="${escapeHtml(image.url)}"
                            alt="${escapeHtml(image.caption)}"
                            loading="lazy"
                            decoding="async"
                        >

                        <span class="gallery-expand"
                            aria-hidden="true">↗</span>

                    </button>

                    <figcaption>

                        ${escapeHtml(image.caption)}

                    </figcaption>

                </figure>

            `).join("")}

        </div>

        <dialog
            class="gallery-dialog"
            aria-label="Project image preview"
        >

            <div class="gallery-dialog-header">

                <span>Project visualisation</span>

                <button
                    type="button"
                    class="gallery-close"
                    aria-label="Close image preview"
                >
                    ×
                </button>

            </div>

            <img alt="">

            <p class="gallery-dialog-caption"></p>

        </dialog>

    `;

    const dialog =
        container.querySelector(".gallery-dialog");

    const dialogImage =
        dialog.querySelector("img");

    const caption =
        dialog.querySelector(".gallery-dialog-caption");

    let lastTrigger = null;

    container.querySelectorAll(".gallery-trigger")
        .forEach(button => {

            const image =
                button.querySelector("img");

            const showFallback = () => {

                button.disabled = true;

                image.hidden = true;

                const message =
                    document.createElement("span");

                message.className =
                    "gallery-unavailable";

                message.textContent =
                    "Image preview unavailable";

                button.append(message);
            };

            image.addEventListener(
                "error",
                showFallback,
                { once: true }
            );

            if (
                image.complete &&
                image.naturalWidth === 0
            ) {
                showFallback();
            }

            button.addEventListener("click", () => {

                const selected =
                    images[Number(button.dataset.galleryIndex)];

                if (!selected) return;

                if (typeof dialog.showModal !== "function") {

                    window.open(
                        selected.url,
                        "_blank",
                        "noopener,noreferrer"
                    );

                    return;
                }

                lastTrigger = button;

                dialogImage.src = selected.url;
                dialogImage.alt = selected.caption;

                caption.textContent =
                    selected.caption;

                dialog.showModal();
            });
        });

    dialog.querySelector(".gallery-close")
        .addEventListener("click", () => {

            dialog.close();
        });

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            dialog.close();
        }
    });

    dialog.addEventListener("close", () => {

        dialogImage.removeAttribute("src");

        lastTrigger?.focus();
    });
}