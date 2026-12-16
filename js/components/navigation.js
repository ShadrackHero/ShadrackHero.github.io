
/* ==========================================
   NAVIGATION CONTROLLER
========================================== */

export function initNavigation() {
    const menuToggle = document.querySelector("#menu-toggle");
    const navigation = document.querySelector("#nav-links");

    if (!navigation) return;

    const links = [...navigation.querySelectorAll("a")];

    function setMenuState(isOpen) {
        navigation.classList.toggle("open", isOpen);

        menuToggle?.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle?.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenuState(!isOpen);
    });

    // Close navigation after selecting a link.
    links.forEach(link => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    // Close when clicking outside the navigation.
    document.addEventListener("click", event => {
        if (
            !navigation.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            setMenuState(false);
        }
    });

    // Keyboard accessibility.
    document.addEventListener("keydown", event => {
        if (
            event.key === "Escape" &&
            navigation.classList.contains("open")
        ) {
            setMenuState(false);
            menuToggle?.focus();
        }
    });

    // Match the CSS navigation breakpoint.
    const desktop = window.matchMedia("(min-width: 1101px)");

    desktop.addEventListener("change", event => {
        if (event.matches) {
            setMenuState(false);
        }
    });

    initScrollTracking(links);
}

/* ==========================================
   ACTIVE SECTION TRACKING
========================================== */

function initScrollTracking(links) {
    const sectionLinks = links.filter(link =>
        link.getAttribute("href")?.startsWith("#")
    );

    const sections = sectionLinks
        .map(link => {
            const id = link.getAttribute("href").slice(1);
            return document.getElementById(id);
        })
        .filter(Boolean);

    if (!sections.length) return;

    let scheduled = false;

    function updateActiveSection() {
        const headerHeight =
            document.querySelector(".site-header")
                ?.offsetHeight ?? 76;

        const offset = headerHeight + 60;

        let activeId = "";

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                activeId = section.id;
            }
        });

        sectionLinks.forEach(link => {
            const isActive =
                link.getAttribute("href") === `#${activeId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        scheduled = false;
    }

    function scheduleUpdate() {
        if (scheduled) return;

        scheduled = true;
        requestAnimationFrame(updateActiveSection);
    }

    window.addEventListener("scroll", scheduleUpdate, {
        passive: true
    });

    window.addEventListener("resize", scheduleUpdate);

    updateActiveSection();
}