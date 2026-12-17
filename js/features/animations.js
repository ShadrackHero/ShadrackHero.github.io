
/* ==========================================
   ACCESSIBLE SCROLL ANIMATIONS
========================================== */

export function initAnimations() {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    const elements = document.querySelectorAll(
        ".section-heading, " +
        ".capability, " +
        ".about-panel, " +
        ".experience-item, " +
        ".certification-card, " +
        ".contact-panel"
    );

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08
        }
    );

    elements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

    reducedMotion.addEventListener("change", event => {
        if (event.matches) {
            observer.disconnect();

            elements.forEach(element => {
                element.classList.add("is-visible");
            });
        }
    });
}