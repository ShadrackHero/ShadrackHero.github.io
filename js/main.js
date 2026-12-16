
"use strict";

// ==========================================
// PORTFOLIO PROJECTS
// ==========================================

const projects = [
    {
        title: "Is South Africa’s Economy Really Recovering?",
        category: "Research",
        status: "Published research",
        description:
            "A data-driven investigation of South Africa’s economic recovery using official Statistics South Africa data (2010–2026). Examines GDP, employment, inflation and real earnings through statistical inference, regression and sensitivity analysis. Includes 11 processed datasets and nine visualisations.",
        tools: [
            "Python",
            "Pandas",
            "NumPy",
            "statsmodels",
            "Matplotlib",
            "Statistical Inference"
        ],
        image:
            "assets/images/sa-economic-recovery.png",
        repo:
            "https://github.com/ShadrackHero/sa-economic-recovery",
        article:
            "https://medium.com/@shadrackherot/is-south-africas-economy-really-recovering-a-data-driven-investigation-3565d666994e",
        demo: "",
        featured: true
    },
    {
        title: "Beyond the Average — Statistical Inference on Student Performance",
        category: "Research",
        status: "Published notebook",
        description:
            "A statistical investigation of student academic performance using hypothesis testing, multiple regression, coefficient significance and sensitivity analysis to examine factors associated with academic outcomes. The project emphasises statistical interpretation, model evaluation and the robustness of analytical findings.",
        tools: [
            "Python",
            "Pandas",
            "SciPy",
            "statsmodels",
            "Seaborn",
            "Statistical Inference"
        ],
        image:
            "assets/images/projects/student-performance-cover.png",
        repo: "",
        demo: "",
        kaggle:
            "https://www.kaggle.com/code/shadreckherongomane/beyond-the-average-statistical-inference-on-stud",
        featured: true
    },
    {
        title: "Gridonomics — South Africa's Energy & Economic Intelligence",
        category: "Analytics",
        status: "Portfolio project",
        description:
            "An end-to-end cloud analytics project investigating the relationship between electricity availability and manufacturing production in South Africa. Integrated official Statistics South Africa datasets using Python and Google BigQuery, developed SQL analytical views, and built a four-page interactive Looker Studio dashboard featuring industry comparisons, correlation analysis, lagged relationships and robustness testing.",
        tools: [
            "Python",
            "Pandas",
            "BigQuery",
            "SQL",
            "Looker Studio"
        ],
        image:
            "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/01_national_overview.png",
        repo:
            "https://github.com/ShadrackHero/gridonomics",
        demo:
            "https://datastudio.google.com/reporting/ed619414-1fa2-464b-ba26-24d9a0e1ed4e",
        featured: true
    },
    {
        title: "OrderFlow — End-to-End Data Engineering & Analytics",
        category: "Data Engineering",
        status: "Portfolio project",
        description:
            "An automated data engineering pipeline that transforms Brazilian e-commerce data into a validated PostgreSQL warehouse and interactive Power BI dashboards. Includes Python orchestration, SQL transformations, data quality checks, transaction rollback, scheduling and audit monitoring.",
        tools: [
            "Python",
            "PostgreSQL",
            "SQL",
            "Power BI",
            "ETL"
        ],
        image:
            "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/01_powerbi_overview.png",
        repo:
            "https://github.com/ShadrackHero/orderflow-data-engineering",
        demo: "",
        featured: true
    },
    {
        title: "ZA Pulse — Provincial COVID-19 Intelligence",
        category: "Analytics",
        status: "Case study",
        description:
            "An end-to-end analytics project exploring South Africa's provincial COVID-19 trends from 2020 to 2022. Built a PostgreSQL warehouse, used Python for data preparation and quality checks, and developed Power BI reporting. The fact table contains 9,909 province-date records, including 61 flagged records retained for transparency.",
        tools: [
            "PostgreSQL",
            "Python",
            "Power BI",
            "DAX"
        ],
        image:
            "https://raw.githubusercontent.com/ShadrackHero/za-pulse-covid19-analytics/main/docs/Screenshot/Cover.png",
        repo:
            "https://github.com/ShadrackHero/za-pulse-covid19-analytics",
        demo: "",
        featured: true
    },
    {
        title: "Hybrid SVIR–ML Forecasting",
        category: "Research",
        status: "In progress",
        description:
            "A research project combining a deterministic Susceptible–Vaccinated–Infected–Recovered (SVIR) model with machine learning to investigate COVID-19 case forecasting. The work connects epidemiological modelling, vaccination dynamics and data-driven prediction. Model formulation and forecasting validation remain in progress.",
        tools: [
            "Python",
            "SVIR",
            "Machine learning"
        ],
        image:
            "https://raw.githubusercontent.com/ShadrackHero/Hybrid-SVIR-ML/main/docs/Screenshot/ProjectCover.jpeg",
        repo:
            "https://github.com/ShadrackHero/Hybrid-SVIR-ML",
        demo: "",
        featured: false
    },
    {
        title: "SpendWise SA — Personal Finance Analytics",
        category: "Full-Stack Development",
        status: "Portfolio project",
        description:
            "A full-stack personal finance analytics application built to process, categorise and visualise simulated South African banking transactions. Features a PostgreSQL database, FastAPI REST endpoints, transaction management, interactive dashboards and monthly financial insights.",
        tools: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "JavaScript",
            "Chart.js"
        ],
        image:
            "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard1.png",
        repo:
            "https://github.com/ShadrackHero/spendwise-sa",
        demo: "",
        featured: false
    }
];

// ==========================================
// DOM ELEMENTS
// ==========================================

const grid = document.querySelector("#project-grid");
const count = document.querySelector("#project-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.querySelector("#theme-toggle");
const root = document.documentElement;

let activeFilter = "All";

// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// ==========================================
// PROJECT CARDS
// ==========================================

function renderProjects() {

    if (!grid) return;

    const visible = projects.filter(project =>
        activeFilter === "All" ||
        project.category === activeFilter
    );

    if (count) {
        count.textContent =
            `${visible.length} project${visible.length === 1 ? "" : "s"}`;
    }

    if (!visible.length) {
        grid.innerHTML =
            '<div class="empty-state">No projects in this category yet.</div>';

        return;
    }

    grid.innerHTML = visible.map(project => {

        const tags = project.tools
            .map(tool =>
                `<span class="tag">${escapeHtml(tool)}</span>`
            )
            .join("");

        const cover = project.image
            ? `<img class="card-cover"
                src="${escapeHtml(project.image)}"
                alt="${escapeHtml(project.title)} preview"
                loading="lazy">`
            : "";

        // GitHub repository

        const repoLink = project.repo
            ? `<a href="${escapeHtml(project.repo)}"
                target="_blank"
                rel="noopener noreferrer">
                GitHub ↗
               </a>`
            : "";

        // Live dashboard

        const demoLink = project.demo
            ? `<a href="${escapeHtml(project.demo)}"
                target="_blank"
                rel="noopener noreferrer">
                Live Dashboard ↗
               </a>`
            : "";

        // Medium article

        const articleLink = project.article
            ? `<a href="${escapeHtml(project.article)}"
                target="_blank"
                rel="noopener noreferrer">
                Read on Medium ↗
               </a>`
            : "";

        // Kaggle notebook

        const kaggleLink = project.kaggle
            ? `<a href="${escapeHtml(project.kaggle)}"
                target="_blank"
                rel="noopener noreferrer">
                View on Kaggle ↗
               </a>`
            : "";

        return `
            <article class="project-card">

                ${cover}

                <div class="card-body">

                    <div class="card-top">

                        <span class="card-type">
                            ${escapeHtml(project.status)} ·
                            ${escapeHtml(project.category)}
                        </span>

                    </div>

                    <h3>${escapeHtml(project.title)}</h3>

                    <p>${escapeHtml(project.description)}</p>

                    <div class="tag-list">
                        ${tags}
                    </div>

                    <div class="card-links">
                        ${articleLink}
                        ${kaggleLink}
                        ${repoLink}
                        ${demoLink}
                    </div>

                </div>

            </article>
        `;

    }).join("");

    // Hide unavailable cover images

    grid.querySelectorAll(".card-cover").forEach(image => {

        image.addEventListener("error", () => {
            image.hidden = true;
            image.style.display = "none";
        });

        if (image.complete && image.naturalWidth === 0) {
            image.hidden = true;
            image.style.display = "none";
        }

    });
}

// ==========================================
// PROJECT FILTERS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeFilter = button.dataset.filter;

        filterButtons.forEach(item => {

            item.setAttribute(
                "aria-pressed",
                String(item === button)
            );

        });

        renderProjects();

    });

});

// ==========================================
// LIGHT / DARK THEME
// ==========================================

function applyTheme(theme, persist = false) {

    root.setAttribute("data-theme", theme);

    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

    }

    if (persist) {

        try {

            localStorage.setItem("theme", theme);

        } catch (error) {

            console.warn(
                "Theme preference could not be saved."
            );

        }

    }
}

let initialTheme = "light";

try {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {

        initialTheme = savedTheme;

    } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {

        initialTheme = "dark";

    }

} catch (error) {

    initialTheme = "light";

}

applyTheme(initialTheme);

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme = root.getAttribute("data-theme");

        applyTheme(
            currentTheme === "dark" ? "light" : "dark",
            true
        );

    });

}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        navLinks.classList.toggle("open", !isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Open navigation" : "Close navigation"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}

// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}

// ==========================================
// INITIALISE PORTFOLIO
// ==========================================

renderProjects();
