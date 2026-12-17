
/* ==========================================
   SHADRECK NGOMANE
   CENTRAL PROJECT CATALOGUE
========================================== */

export const projects = [

    // ======================================
    // 01 — ECONOMIC RECOVERY
    // ======================================

    {
        id: "PRJ-001",
        slug: "economic-recovery",
        dataSources: [
            "Statistics South Africa — Quarterly Gross Domestic Product (P0441).",
            "Statistics South Africa — Mid-Year Population Estimates (P0302).",
            "Statistics South Africa — Quarterly Labour Force Survey (P0211).",
            "Statistics South Africa — Consumer Price Index (P0141).",
            "Statistics South Africa — Quarterly Employment Statistics (P0277)."
        ],
        shortTitle: "Economic Recovery",

        title: "Is South Africa’s Economy Really Recovering?",

        category: "Research",
        domain: "Economics",
        status: "Published research",
        featured: true,

        description:
            "A data-driven investigation of South Africa’s economic recovery using official Statistics South Africa data (2010–2026). Examines GDP, employment, inflation and real earnings through statistical inference, regression and sensitivity analysis.",

        objective:
            "Investigate whether South Africa's economic recovery is reflected across multiple economic and labour-market indicators.",

        tools: [
            "Python",
            "Pandas",
            "NumPy",
            "statsmodels",
            "Matplotlib",
            "Statistical Inference"
        ],

        dataSources: [
            "Statistics South Africa"
        ],

        methodology: [
            "Economic data acquisition",
            "Data cleaning and harmonisation",
            "Exploratory data analysis",
            "Statistical inference",
            "Regression analysis",
            "Sensitivity analysis",
            "Research communication"
        ],

        metrics: [
            {
                value: "2010–2026",
                label: "Study period"
            },
            {
                value: "11",
                label: "Processed datasets"
            },
            {
                value: "9",
                label: "Visualisations"
            }
        ],

        deliverables: [
            "Processed economic datasets",
            "Statistical analysis",
            "Research visualisations",
            "Published Medium article"
        ],

        limitations: [

            "The indicators have different observation frequencies and reference dates, limiting direct period-to-period comparisons.",

            "GDP per capita cannot describe how income is distributed across households.",

            "Population reconstruction introduces estimation uncertainty into population-adjusted indicators.",

            "National CPI may differ from the inflation experienced by individual households.",

            "Earnings statistics exclude informal employment and agricultural workers; changes may also reflect seasonality and workforce composition.",

            "Historical GDP projections and employment benchmarks provide descriptive comparisons rather than estimates of causal impacts.",

            "The recovery scorecard presents separate economic indicators without imposing a composite weighting scheme."

        ],

        image:
            "assets/images/projects/sa-economic-recovery.png",

        gallery: [
            {
                src: "assets/images/projects/sa-economic-recovery.png",
                caption: "Economic recovery research cover"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/sa-economic-recovery",

        article:
            "https://medium.com/@shadrackherot/is-south-africas-economy-really-recovering-a-data-driven-investigation-3565d666994e",

        kaggle: "",
        demo: "",

        relatedProjects: [
            "gridonomics",
            "student-performance"
        ]
    },

    // ======================================
    // 02 — STUDENT PERFORMANCE
    // ======================================

    {
        id: "PRJ-002",
        slug: "student-performance",
        shortTitle: "Beyond the Average",

        title:
            "Beyond the Average — Statistical Inference on Student Performance",

        category: "Research",
        domain: "Education",
        status: "Published notebook",
        featured: true,

        description:
            "A statistical investigation of student academic performance using hypothesis testing, multiple regression, coefficient significance and sensitivity analysis to examine factors associated with academic outcomes.",

        objective:
            "Investigate factors associated with academic performance through statistical inference and regression modelling.",

        tools: [
            "Python",
            "Pandas",
            "SciPy",
            "statsmodels",
            "Seaborn",
            "Statistical Inference"
        ],

        dataSources: [],

        methodology: [
            "Exploratory data analysis",
            "Hypothesis testing",
            "Multiple regression",
            "Coefficient significance testing",
            "Model evaluation",
            "Sensitivity analysis"
        ],

        metrics: [],

        deliverables: [
            "Statistical analysis notebook",
            "Regression models",
            "Research visualisations",
            "Published Kaggle notebook"
        ],

        limitations: [],

        image:
            "assets/images/projects/student-performance-cover.png",

        gallery: [
            {
                src: "assets/images/projects/student-performance-cover.png",
                caption: "Student performance research cover"
            }
        ],

        repo: "",
        article: "",

        kaggle:
            "https://www.kaggle.com/code/shadreckherongomane/beyond-the-average-statistical-inference-on-stud",

        demo: "",

        relatedProjects: [
            "economic-recovery",
            "hybrid-svir-ml"
        ]
    },

    // ======================================
    // 03 — GRIDONOMICS
    // ======================================

    {
        id: "PRJ-003",
        slug: "gridonomics",
        shortTitle: "Gridonomics",

        title:
            "Gridonomics — South Africa's Energy & Economic Intelligence",

        category: "Analytics",
        domain: "Energy and Economics",
        status: "Portfolio project",
        featured: true,

        description:
            "An end-to-end cloud analytics project investigating the relationship between electricity availability and manufacturing production in South Africa. Integrated official Statistics South Africa datasets using Python and Google BigQuery, developed SQL analytical views and built an interactive Looker Studio dashboard.",

        objective:
            "Examine relationships between electricity availability and manufacturing production in South Africa.",

        tools: [
            "Python",
            "Pandas",
            "BigQuery",
            "SQL",
            "Looker Studio"
        ],

        dataSources: [
            "Statistics South Africa"
        ],

        methodology: [
            "Official dataset acquisition",
            "Python data preparation",
            "Cloud data integration",
            "BigQuery analytical modelling",
            "SQL analytical views",
            "Correlation analysis",
            "Lagged relationship analysis",
            "Robustness testing",
            "Dashboard development"
        ],

        metrics: [
            {
                value: "4",
                label: "Dashboard pages"
            }
        ],

        deliverables: [
            "Cloud analytical datasets",
            "SQL analytical views",
            "Interactive Looker Studio dashboard"
        ],

        limitations: [],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/01_national_overview.png",

        gallery: [
            {
                src: "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/01_national_overview.png",
                caption: "National overview dashboard"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/gridonomics",

        article: "",
        kaggle: "",

        demo:
            "https://datastudio.google.com/reporting/ed619414-1fa2-464b-ba26-24d9a0e1ed4e",

        relatedProjects: [
            "economic-recovery",
            "orderflow"
        ]
    },

    // ======================================
    // 04 — ORDERFLOW
    // ======================================

    {
        id: "PRJ-004",
        slug: "orderflow",
        shortTitle: "OrderFlow",

        title:
            "OrderFlow — End-to-End Data Engineering & Analytics",

        category: "Data Engineering",
        domain: "E-commerce",
        status: "Portfolio project",
        featured: true,

        description:
            "An automated data engineering pipeline that transforms Brazilian e-commerce data into a validated PostgreSQL warehouse and interactive Power BI dashboards. Includes Python orchestration, SQL transformations, data quality checks, transaction rollback, scheduling and audit monitoring.",

        objective:
            "Build a reproducible data engineering pipeline that converts raw transactional data into reliable analytical outputs.",

        tools: [
            "Python",
            "PostgreSQL",
            "SQL",
            "Power BI",
            "ETL"
        ],

        dataSources: [
            "Brazilian e-commerce dataset"
        ],

        methodology: [
            "Raw data ingestion",
            "Python orchestration",
            "Database staging",
            "SQL transformations",
            "Data quality validation",
            "Transaction rollback",
            "Audit monitoring",
            "Scheduled execution",
            "Business intelligence reporting"
        ],

        metrics: [],

        deliverables: [
            "Automated ETL pipeline",
            "PostgreSQL data warehouse",
            "Data quality validation routines",
            "Audit monitoring",
            "Power BI dashboards"
        ],

        limitations: [],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/01_powerbi_overview.png",

        gallery: [
            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/01_powerbi_overview.png",
                caption: "Power BI analytical overview"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/orderflow-data-engineering",

        article: "",
        kaggle: "",
        demo: "",

        relatedProjects: [
            "gridonomics",
            "za-pulse",
            "spendwise-sa"
        ]
    },

    // ======================================
    // 05 — ZA PULSE
    // ======================================

    {
        id: "PRJ-005",
        slug: "za-pulse",
        shortTitle: "ZA Pulse",

        title:
            "ZA Pulse — Provincial COVID-19 Intelligence",

        category: "Analytics",
        domain: "Public Health",
        status: "Case study",
        featured: true,

        description:
            "An end-to-end analytics project exploring South Africa's provincial COVID-19 trends from 2020 to 2022. Built a PostgreSQL warehouse, used Python for data preparation and quality checks, and developed Power BI reporting.",

        objective:
            "Develop a reliable analytical environment for investigating provincial COVID-19 trends in South Africa.",

        tools: [
            "PostgreSQL",
            "Python",
            "Power BI",
            "DAX"
        ],

        dataSources: [],

        methodology: [
            "Data preparation",
            "Data quality assessment",
            "Relational data modelling",
            "PostgreSQL warehouse development",
            "DAX calculations",
            "Power BI reporting"
        ],

        metrics: [
            {
                value: "2020–2022",
                label: "Study period"
            },
            {
                value: "9,909",
                label: "Province-date records"
            },
            {
                value: "61",
                label: "Flagged records retained"
            }
        ],

        deliverables: [
            "PostgreSQL analytical warehouse",
            "Validated analytical datasets",
            "Power BI reporting"
        ],

        limitations: [],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/za-pulse-covid19-analytics/main/docs/Screenshot/Cover.png",

        gallery: [
            {
                src: "https://raw.githubusercontent.com/ShadrackHero/za-pulse-covid19-analytics/main/docs/Screenshot/Cover.png",
                caption: "ZA Pulse project cover"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/za-pulse-covid19-analytics",

        article: "",
        kaggle: "",
        demo: "",

        relatedProjects: [
            "hybrid-svir-ml",
            "orderflow"
        ]
    },

    // ======================================
    // 06 — HYBRID SVIR-ML
    // ======================================

    {
        id: "PRJ-006",
        slug: "hybrid-svir-ml",
        shortTitle: "Hybrid SVIR–ML",

        title: "Hybrid SVIR–ML Forecasting",

        category: "Research",
        domain: "Mathematical Epidemiology",
        status: "In progress",
        featured: false,

        description:
            "A research project combining a deterministic Susceptible–Vaccinated–Infected–Recovered model with machine learning to investigate COVID-19 case forecasting.",

        objective:
            "Investigate the integration of deterministic epidemiological modelling and machine learning for COVID-19 forecasting.",

        tools: [
            "Python",
            "SVIR",
            "Machine Learning"
        ],

        dataSources: [],

        methodology: [
            "Mathematical model formulation",
            "Deterministic compartmental modelling",
            "Vaccination dynamics",
            "Machine learning integration",
            "Forecasting validation"
        ],

        metrics: [],

        deliverables: [
            "Developing mathematical model",
            "Research implementation"
        ],

        limitations: [
            "Model formulation remains in progress.",
            "Forecasting validation is not yet complete."
        ],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/Hybrid-SVIR-ML/main/docs/Screenshot/ProjectCover.jpeg",

        gallery: [
            {
                src: "https://raw.githubusercontent.com/ShadrackHero/Hybrid-SVIR-ML/main/docs/Screenshot/ProjectCover.jpeg",
                caption: "Hybrid SVIR–ML research cover"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/Hybrid-SVIR-ML",

        article: "",
        kaggle: "",
        demo: "",

        relatedProjects: [
            "za-pulse",
            "student-performance"
        ]
    },

    // ======================================
    // 07 — SPENDWISE SA
    // ======================================

    {
        id: "PRJ-007",
        slug: "spendwise-sa",
        shortTitle: "SpendWise SA",

        title:
            "SpendWise SA — Personal Finance Analytics",

        category: "Full-Stack Development",
        domain: "Personal Finance",
        status: "Portfolio project",
        featured: false,

        description:
            "A full-stack personal finance analytics application built to process, categorise and visualise simulated South African banking transactions. Features a PostgreSQL database, FastAPI REST endpoints, transaction management and interactive dashboards.",

        objective:
            "Develop a full-stack application for managing and analysing personal financial transactions.",

        tools: [
            "Python",
            "FastAPI",
            "PostgreSQL",
            "JavaScript",
            "Chart.js"
        ],

        dataSources: [
            "Simulated South African banking transactions"
        ],

        methodology: [
            "Relational database development",
            "REST API development",
            "Transaction categorisation",
            "Frontend integration",
            "Interactive data visualisation",
            "Monthly financial analysis"
        ],

        metrics: [],

        deliverables: [
            "PostgreSQL database",
            "FastAPI REST endpoints",
            "Transaction management interface",
            "Interactive financial dashboards"
        ],

        limitations: [
            "The application uses simulated banking transactions."
        ],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard1.png",

        gallery: [
            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard1.png",
                caption: "Personal finance dashboard"
            }
        ],

        repo:
            "https://github.com/ShadrackHero/spendwise-sa",

        article: "",
        kaggle: "",
        demo: "",

        relatedProjects: [
            "orderflow",
            "gridonomics"
        ]
    }
];
