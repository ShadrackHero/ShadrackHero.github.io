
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

        disclosure: "public",

        shortTitle: "Economic Recovery",

        title:
            "Is South Africa’s Economy Really Recovering?",

        category: "Research",

        domain: "Economics",

        status: "Published research",

        featured: true,

        description:
            "A data-driven investigation of South Africa’s economic recovery using official Statistics South Africa data (2010–2026). Examines GDP, employment, inflation and real earnings through statistical inference, regression and sensitivity analysis.",

        objective:
            "Investigate whether South Africa's economic recovery is reflected across aggregate economic output, population-adjusted production, labour-market conditions, consumer prices and real earnings.",

        tools: [

            "Python",
            "Pandas",
            "NumPy",
            "statsmodels",
            "Matplotlib",
            "Statistical Inference"

        ],

        dataSources: [

            "Statistics South Africa — Quarterly Gross Domestic Product (P0441).",

            "Statistics South Africa — Mid-Year Population Estimates (P0302).",

            "Statistics South Africa — Quarterly Labour Force Survey (P0211).",

            "Statistics South Africa — Consumer Price Index (P0141).",

            "Statistics South Africa — Quarterly Employment Statistics (P0277)."

        ],

        methodology: [

            "Acquire historical economic datasets from official Statistics South Africa publications.",

            "Clean, standardise and harmonise economic indicators across different observation frequencies.",

            "Conduct exploratory data analysis and historical trend assessment.",

            "Evaluate aggregate real GDP recovery against pre-pandemic benchmarks.",

            "Calculate population-adjusted economic output.",

            "Investigate employment and labour-market recovery.",

            "Analyse cumulative consumer price changes.",

            "Calculate inflation-adjusted average monthly earnings.",

            "Apply statistical inference and regression analysis.",

            "Evaluate statistical relationships using HAC-robust inference.",

            "Conduct sensitivity analysis using alternative historical benchmarks.",

            "Communicate analytical findings through research visualisations and a published research article."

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
            },

            {
                value: "+2.24%",
                label: "Real GDP change"
            },

            {
                value: "−5.36%",
                label: "Real GDP per capita change"
            }

        ],

        deliverables: [

            "Processed economic datasets.",

            "Exploratory statistical analysis.",

            "Economic recovery scorecard.",

            "Population-adjusted economic indicators.",

            "Labour-market recovery assessment.",

            "Inflation and real earnings analysis.",

            "Regression and statistical inference results.",

            "Sensitivity analysis.",

            "Research visualisations.",

            "Published Medium research article."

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

                caption: "South Africa's Economic Recovery — Research publication cover"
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
        disclosure: "public",
        shortTitle: "Beyond the Average",

        title:
            "Beyond the Average — Statistical Inference on Student Performance",

        category: "Research",
        domain: "Education",
        status: "Published notebook",
        featured: true,

        description:
            "A quantitative investigation of academic performance that extends beyond descriptive averages to examine statistical relationships, hypothesis testing, multiple regression, coefficient significance, model evaluation and sensitivity analysis. The project demonstrates the application of statistical inference to educational data using Python.",
        objective:
            "Investigate factors associated with academic performance through statistical inference and multiple regression modelling, while distinguishing statistical significance, practical interpretation and the limitations of observational evidence.",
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

            "Explore the structure and characteristics of the academic performance dataset.",

            "Conduct exploratory data analysis to examine distributions and relationships between variables.",

            "Formulate statistical hypotheses concerning academic performance.",

            "Apply hypothesis testing to evaluate statistical evidence.",

            "Develop multiple regression models to investigate conditional associations.",

            "Evaluate regression coefficients and their statistical significance.",

            "Assess the performance and interpretability of statistical models.",

            "Conduct sensitivity analysis to investigate the robustness of analytical conclusions.",

            "Communicate statistical findings through research visualisations and written interpretation."

        ],

        metrics: [],

        deliverables: [

            "Published Kaggle research notebook.",

            "Exploratory statistical analysis.",

            "Statistical hypothesis testing.",

            "Multiple regression models.",

            "Regression coefficient significance analysis.",

            "Model evaluation and sensitivity analysis.",

            "Research visualisations and statistical interpretation."

        ],

        limitations: [

            "Statistical associations do not independently establish causal relationships between explanatory variables and academic outcomes.",

            "Regression-based inference depends on the appropriateness of the model specification and underlying statistical assumptions.",

            "Unobserved explanatory variables may introduce omitted-variable bias.",

            "Correlated explanatory variables may affect the stability and interpretation of individual regression coefficients.",

            "Statistical significance does not necessarily imply educational or practical significance.",

            "Generalisation beyond the analysed sample depends on dataset representativeness and the original sampling design.",

            "Analytical conclusions may be sensitive to variable selection, data preparation and model specification."

        ],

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


    // ======================================
    // 03 — GRIDONOMICS
    // ======================================

    {
        id: "PRJ-003",

        slug: "gridonomics",

        disclosure: "public",

        shortTitle: "Gridonomics",

        title:
            "Gridonomics — South Africa's Energy & Economic Intelligence",

        category: "Analytics",

        domain: "Energy and Economics",

        status: "Portfolio project",

        featured: true,

        description:
            "An end-to-end cloud analytics project investigating the relationship between electricity availability and manufacturing production in South Africa. Integrates official Statistics South Africa datasets using Python and Google BigQuery, develops reusable SQL analytical views and delivers an interactive four-page Looker Studio dashboard supported by statistical correlation and robustness analysis.",

        objective:
            "Investigate the statistical relationship between electricity availability growth and manufacturing production growth in South Africa using an integrated cloud analytics architecture, contemporaneous and lagged correlation analysis, and robustness testing.",

        tools: [

            "Python",

            "Pandas",

            "BigQuery",

            "SQL",

            "Looker Studio"

        ],

        dataSources: [

            "Statistics South Africa — Electricity Generated and Available for Distribution (P4141).",

            "Statistics South Africa — Manufacturing: Production and Sales (P3041.2).",

            "Historical monthly electricity indicators covering January 1985 to September 2026.",

            "Historical monthly manufacturing indicators covering January 1998 to September 2026."

        ],

        methodology: [

            "Acquire historical electricity and manufacturing data from official Statistics South Africa publications.",

            "Inspect, clean and standardise source datasets using Python and Pandas.",

            "Validate monthly reporting dates, duplicate records and missing observations.",

            "Integrate electricity and manufacturing datasets using aligned monthly reporting dates.",

            "Load processed datasets into Google BigQuery.",

            "Develop reusable GoogleSQL analytical views.",

            "Calculate year-on-year electricity and manufacturing growth rates using twelve-month comparisons.",

            "Evaluate contemporaneous relationships using Pearson correlation.",

            "Investigate lagged relationships at zero, one, two and three months.",

            "Perform robustness analysis by excluding selected pandemic years.",

            "Analyse historical manufacturing sector performance.",

            "Develop an interactive four-page Looker Studio dashboard."

        ],

        metrics: [

            {
                value: "2,505",
                label: "Electricity source records"
            },

            {
                value: "75,900",
                label: "Manufacturing source records"
            },

            {
                value: "345",
                label: "Integrated months"
            },

            {
                value: "333",
                label: "Paired growth observations"
            },

            {
                value: "0.6483",
                label: "Pearson correlation"
            },

            {
                value: "4",
                label: "Dashboard pages"
            }

        ],

        deliverables: [

            "Processed electricity and manufacturing datasets.",

            "Integrated monthly analytical dataset.",

            "Google BigQuery cloud data warehouse.",

            "Reusable GoogleSQL analytical views.",

            "Year-on-year growth indicators.",

            "Contemporaneous correlation analysis.",

            "Lagged relationship analysis.",

            "Pandemic-period robustness assessment.",

            "Manufacturing sector performance analysis.",

            "Interactive four-page Looker Studio dashboard.",

            "Dashboard PDF exports.",

            "Technical project documentation."

        ],

        limitations: [

            "The analysis relies on published historical observations and is subject to revisions in official statistical datasets.",

            "Electricity availability does not capture every dimension of electricity reliability, including the frequency and duration of supply interruptions.",

            "Manufacturing performance is influenced by multiple economic factors beyond electricity availability.",

            "Pearson correlation measures linear association and does not establish causality.",

            "Pandemic-period observations influence the magnitude of the measured relationship.",

            "Lagged correlations do not establish predictive performance or causal mechanisms.",

            "Differences between electricity production and electricity availability should not automatically be interpreted as electricity losses or load-shedding.",

            "The cloud environment requires manual configuration and is not currently supported by a fully automated deployment pipeline."

        ],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/01_national_overview.png",

        gallery: [

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/01_national_overview.png",

                caption: "National Overview — Electricity and manufacturing indicators"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/02_electricity_intelligence.jpg",

                caption: "Electricity Intelligence — Historical electricity production and availability"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/03_manufacturing_performance.png",

                caption: "Manufacturing Performance — National and sector-level analysis"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/gridonomics/main/screenshots/04_energy_economy_relationship.png",

                caption: "Energy–Economy Relationship — Correlation, lagged relationships and robustness analysis"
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
        disclosure: "public",
        shortTitle: "OrderFlow",

        title:
            "OrderFlow — End-to-End Data Engineering & Analytics",

        category: "Data Engineering",
        domain: "E-commerce",
        status: "Portfolio project",
        featured: true,

        description:
            "An end-to-end data engineering and business intelligence project transforming over 1.65 million Brazilian e-commerce source records into a validated PostgreSQL dimensional warehouse. Implements Python-based ETL orchestration, SQL transformations, automated data quality gates, transaction rollback, repeatability testing, scheduled execution, audit monitoring and interactive Power BI reporting.",
        objective:
            "Design and implement a reproducible data engineering pipeline that transforms heterogeneous transactional datasets into a reliable dimensional warehouse, supported by automated validation, transaction management, operational monitoring and business intelligence reporting.",
        tools: [

            "Python",
            "Pandas",
            "PostgreSQL",
            "SQL",
            "psycopg",
            "Power BI",
            "Power Query",
            "DAX",
            "ETL",
            "Windows Task Scheduler"

        ],

        dataSources: [

            "Brazilian E-Commerce Public Dataset by Olist, publicly distributed through Kaggle.",

            "Nine relational CSV datasets containing 1,650,922 source records.",

            "99,441 order records and 99,441 customer records.",

            "112,650 order item records and 103,886 payment records.",

            "99,224 customer review records.",

            "32,951 product records and 3,095 seller records.",

            "1,000,163 geolocation records and 71 product category translation records."

        ],

        methodology: [

            "Inspect and profile the nine source CSV datasets using Python and Pandas.",

            "Identify missing values, inconsistent data types, duplicate identifiers and relational integrity considerations.",

            "Design PostgreSQL schemas separating raw ingestion, staging transformations, core modelling, analytics and auditing.",

            "Load original source records into the raw database layer.",

            "Standardise data types and transform source records using SQL staging routines.",

            "Construct four dimension tables and three fact tables.",

            "Implement primary keys, foreign keys and relational integrity checks.",

            "Develop automated row-count reconciliation and financial validation routines.",

            "Orchestrate transformation and validation stages through Python.",

            "Implement transaction management and rollback mechanisms for failed executions.",

            "Evaluate repeated execution using row-count idempotency tests.",

            "Automate pipeline execution using Windows Task Scheduler.",

            "Record pipeline execution outcomes, duration and errors in PostgreSQL audit tables.",

            "Create reusable analytical SQL views.",

            "Develop interactive Power BI dashboards using Power Query and DAX."

        ],

        metrics: [

            {
                value: "1.65M",
                label: "Source records"
            },

            {
                value: "9",
                label: "Source datasets"
            },

            {
                value: "7",
                label: "Core warehouse tables"
            },

            {
                value: "108s",
                label: "Recorded ETL execution"
            },

            {
                value: "4",
                label: "Power BI report pages"
            }

        ],

        deliverables: [

            "Python-based ETL orchestration pipeline.",

            "Layered PostgreSQL data warehouse.",

            "Four dimension tables and three fact tables.",

            "Reusable SQL transformation and analytical views.",

            "Automated core and analytics validation routines.",

            "Transaction rollback test implementation.",

            "Row-count idempotency testing evidence.",

            "PostgreSQL pipeline execution audit and monitoring framework.",

            "Windows Task Scheduler automation.",

            "Four-page interactive Power BI report.",

            "Technical documentation and data quality report."

        ],

        limitations: [

            "The source dataset represents a historical Brazilian e-commerce marketplace and may not generalise to other commercial environments.",

            "Pipeline performance depends on available hardware, database configuration and system workload.",

            "The recorded execution duration represents a successful local run rather than a comprehensive performance benchmark.",

            "Idempotency testing currently evaluates row-count stability rather than complete row-level content equivalence.",

            "The repository does not currently provide a fully containerised deployment environment.",

            "Pipeline execution depends on an appropriately configured PostgreSQL environment and locally available source datasets.",

            "The initial database setup and raw ingestion are separate from the main transformation pipeline.",

            "Windows Task Scheduler introduces operating-system-specific scheduling dependencies.",

            "Incremental loading and change data capture are proposed future enhancements.",

            "Automated failure notifications and distributed workflow orchestration have not yet been implemented."

        ],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/01_powerbi_overview.png",


        gallery: [

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/01_powerbi_overview.png",
                caption: "Power BI Overview — Commercial performance indicators"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/02_powerbi_sales_payments.png",
                caption: "Sales and Payments — Transaction and payment analysis"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/03_powerbi_customer_geography.png",
                caption: "Customer Geography — Spatial distribution of customers"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/04_powerbi_reviews_quality.png",
                caption: "Reviews and Quality — Customer satisfaction analysis"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/05_etl_success.png",
                caption: "ETL Execution — Successful transformation and validation"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/06_core_validation.png",
                caption: "Core Validation — Warehouse data integrity checks"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/07_idempotency_test.png",
                caption: "Idempotency Testing — Repeated execution row-count stability"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/08_task_scheduler.png",
                caption: "Pipeline Automation — Windows Task Scheduler execution"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/orderflow-data-engineering/main/screenshots/09_pipeline_monitoring.png",
                caption: "Operational Monitoring — Pipeline execution history and audit records"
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
        disclosure: "public",
        shortTitle: "ZA Pulse",

        title:
            "ZA Pulse — Provincial COVID-19 Intelligence",

        category: "Analytics",
        domain: "Public Health",
        status: "Case study",
        featured: true,

        description:
            "An end-to-end public health analytics project investigating South Africa's provincial COVID-19 trends between March 2020 and December 2022. Integrates historical surveillance data into a PostgreSQL analytical warehouse, implements transparent data quality rules, calculates population-normalised indicators and delivers interactive Power BI reporting using DAX.",
        objective:
            "Develop a transparent and reproducible public health analytical environment for investigating provincial COVID-19 burden, transmission trends, vaccination dose coverage and historical data quality across South Africa.",
        tools: [

            "Python",
            "Pandas",
            "PostgreSQL",
            "SQL",
            "Power BI",
            "DAX",
            "Jupyter Notebook",
            "Data Quality Engineering"

        ],

        dataSources: [

            "COVID-19 South Africa data repository maintained by Data Science for Social Impact at the University of Pretoria (dsfsi/covid19za).",

            "Historical COVID-19 surveillance data compiled from the National Institute for Communicable Diseases and the South African Department of Health.",

            "Statistics South Africa — Mid-Year Population Estimates 2021 (P0302), used for population-normalised indicators.",

            "Historical provincial confirmed cases, recoveries, deaths and vaccination dose series.",

            "Primary COVID-19 dataset distributed under the Creative Commons Attribution-ShareAlike 4.0 licence.",

            "Manually defined epidemic wave classifications and analytical annotations."

        ],

        methodology: [

            "Acquire historical provincial COVID-19 surveillance and population datasets.",

            "Inspect source data using Python and Jupyter Notebook.",

            "Identify missing observations, historical revisions and inconsistent source records.",

            "Develop PostgreSQL raw, staging, core and metadata schemas.",

            "Standardise provincial identifiers and official reporting dates.",

            "Construct a fact table at province-by-report-date analytical grain.",

            "Derive newly reported values from successive cumulative observations.",

            "Calculate active cases using confirmed cases, recoveries and deaths.",

            "Calculate population-normalised burden and newly reported cases per 100,000 people.",

            "Calculate vaccination dose coverage using 2021 population estimates.",

            "Implement warehouse data quality rules for historical revisions and inconsistent observations.",

            "Retain flagged records to preserve source transparency.",

            "Develop a Power BI Import semantic model.",

            "Implement analytical DAX measures for cumulative stocks, newly reported values, moving averages and population-normalised indicators.",

            "Validate dashboard outputs against warehouse-level reference calculations.",

            "Develop interactive reporting for national trends, provincial comparisons, vaccination and data quality."

        ],

        metrics: [

            {
                value: "2020–2022",
                label: "Study period"
            },

            {
                value: "9,909",
                label: "Fact records"
            },

            {
                value: "61",
                label: "Flagged records retained"
            },

            {
                value: "9",
                label: "Provinces"
            },

            {
                value: "5",
                label: "Power BI report pages"
            },

            {
                value: "0.62%",
                label: "Flagged record share"
            }

        ],

        deliverables: [

            "PostgreSQL public health analytical warehouse.",

            "Provincial COVID-19 fact table and supporting dimensions.",

            "Source metadata registry.",

            "Data inspection and validation notebooks.",

            "Warehouse data quality classification rules.",

            "DAX analytical measure library.",

            "Five-page interactive Power BI report.",

            "National and provincial burden indicators.",

            "Vaccination dose coverage analysis.",

            "Historical revision and data quality reporting.",

            "Documented warehouse and dashboard validation results."

        ],

        limitations: [

            "Published confirmed cases do not represent all infections in the population because testing and surveillance coverage may vary.",

            "Official reporting dates do not necessarily correspond to the dates on which infections occurred.",

            "Historical revisions may produce negative changes between successive cumulative observations.",

            "The analysis uses fixed 2021 population estimates across the historical study period.",

            "Vaccination coverage represents administered doses relative to population, not the percentage of unique individuals vaccinated.",

            "Dose-based coverage may exceed 100 percent when individuals receive multiple doses.",

            "The UNKNOWN reporting category has no assigned population denominator and is excluded from province-specific rate calculations.",

            "Unflagged records are not guaranteed to be free from all possible data quality issues.",

            "Epidemic wave classifications and analytical annotations are manually defined.",

            "The analysis is descriptive and does not independently establish causal relationships.",

            "The Power BI Import model requires access to the configured PostgreSQL database for data refresh."

        ],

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
        disclosure: "restricted",
        shortTitle: "MSc Research",

        title:
            "Mathematical Epidemiology and Machine Learning",

        category: "Research",

        domain: "Applied Mathematics",

        status: "MSc Research in progress",

        featured: false,

        description:
            "An ongoing postgraduate research investigation at the intersection of applied mathematics, mathematical epidemiology, scientific computing and machine learning.",

        objective:
            "Investigate the integration of mathematical modelling and computational methods within an epidemiological research framework.",

        disclosureNotice:
            "Detailed research materials are withheld pending dissertation submission and approval for public disclosure.",

        tools: [

            "Python",
            "LaTeX",
            "Mathematical Modelling",
            "Differential Equations",
            "Numerical Analysis",
            "Machine Learning"

        ],

        dataSources: [],

        methodology: [

            "Mathematical modelling",

            "Theoretical investigation",

            "Scientific computing",

            "Computational analysis",

            "Statistical and machine learning methods"

        ],

        metrics: [],

        deliverables: [],

        limitations: [

            "This research is currently under development as part of an MSc programme.",

            "Detailed methodology, mathematical formulations, research data and findings are withheld pending dissertation submission and approval for public disclosure."

        ],

        image: "",

        gallery: [],

        repo: "",

        article: "",

        kaggle: "",

        demo: "",

        relatedProjects: []

    },

    // ======================================
    // 07 — SPENDWISE SA
    // ======================================

    {
        id: "PRJ-007",
        slug: "spendwise-sa",
        disclosure: "public",
        shortTitle: "SpendWise SA",

        title:
            "SpendWise SA — Personal Finance Analytics",

        category: "Full-Stack Development",
        domain: "Personal Finance",
        status: "Portfolio project",
        featured: false,

        description:
            "A full-stack personal finance analytics application integrating Python-based financial data processing, PostgreSQL relational storage, FastAPI REST endpoints and an interactive JavaScript frontend. The application transforms simulated South African banking transactions into structured financial summaries, transaction classifications and interactive analytical visualisations.",
        objective:
            "Design and implement a database-backed financial analytics application that integrates transaction extraction, data transformation, relational modelling, REST API development and interactive frontend visualisation.",
        tools: [

            "Python",
            "FastAPI",
            "PostgreSQL",
            "SQL",
            "Psycopg",
            "REST API",
            "HTML",
            "CSS",
            "JavaScript",
            "Chart.js"

        ],

        dataSources: [

            "Fictional financial transaction datasets designed to reflect realistic South African banking scenarios.",

            "Synthetic income and expenditure transaction records.",

            "Transaction structures informed by real-world banking statement formats.",

            "Financial transaction categories and classification metadata."

        ],

        methodology: [

            "Define financial transaction structures and analytical requirements.",

            "Extract and prepare simulated financial transaction records.",

            "Clean and standardise transaction attributes using Python.",

            "Categorise financial transactions for analytical reporting.",

            "Implement relational database tables and relationships using PostgreSQL.",

            "Develop SQL queries for transaction retrieval and financial aggregation.",

            "Establish database connectivity using Psycopg.",

            "Implement FastAPI REST endpoints for financial information.",

            "Integrate backend responses with the JavaScript frontend.",

            "Develop transaction search, filtering and classification review interfaces.",

            "Construct monthly income, expenditure and net classified cash flow summaries.",

            "Develop interactive financial visualisations using Chart.js.",

            "Integrate dashboard, transaction management, category management and financial insights pages."

        ],

        metrics: [

            {
                value: "4",
                label: "Application pages"
            },

            {
                value: "7",
                label: "Documented screenshots"
            },

            {
                value: "REST",
                label: "API architecture"
            },

            {
                value: "SQL",
                label: "Relational data layer"
            }

        ],

        deliverables: [

            "PostgreSQL relational database schema.",

            "Python financial transaction extraction and transformation components.",

            "Financial transaction categorisation workflow.",

            "FastAPI REST backend.",

            "Database connectivity and SQL analytical queries.",

            "Interactive financial dashboard.",

            "Transaction management interface.",

            "Category management interface.",

            "Monthly financial insights interface.",

            "Interactive Chart.js visualisations.",

            "Technical documentation and application screenshots."

        ],

        limitations: [

            "The application uses fictional financial transactions rather than live banking data.",

            "The financial dataset is intended for educational and portfolio demonstration purposes.",

            "The application is not affiliated with a bank or financial institution.",

            "Transaction classification accuracy requires further evaluation and refinement.",

            "Automated categorisation rules remain an area for future development.",

            "The repository does not include private banking records or populated transaction datasets.",

            "Database initialisation and transaction loading require additional local configuration.",

            "The application requires a running FastAPI backend and configured PostgreSQL database.",

            "Production-grade security, scalability and deployment readiness have not been established by the documented implementation.",

            "The application is an analytical demonstration rather than a regulated financial advisory platform."

        ],

        image:
            "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard1.png",


        gallery: [

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard1.png",

                caption: "Financial Dashboard — Income, expenditure and transaction indicators"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Dashboard2.png",

                caption: "Financial Dashboard — Additional analytical visualisations"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Transactions.png",

                caption: "Transaction Management — Financial transaction records"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Transactions2.png",

                caption: "Transaction Management — Additional transaction analysis"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Categories.png",

                caption: "Category Management — Transaction classifications"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Categories2.png",

                caption: "Category Management — Additional category analysis"
            },

            {
                src: "https://raw.githubusercontent.com/ShadrackHero/spendwise-sa/main/docs/screenshots/Insight.png",

                caption: "Financial Insights — Monthly income, expenditure and classified cash flow"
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
