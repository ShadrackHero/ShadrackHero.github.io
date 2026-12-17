
/* ==========================================
   TECHNICAL CASE STUDY METADATA
========================================== */

export const caseStudies = {

    "economic-recovery": {

        subtitle:
            "Statistical investigation of South Africa's economic recovery",

        architecture: [
            {
                title: "Official economic data",
                description: "Statistics South Africa datasets"
            },
            {
                title: "Data preparation",
                description: "Python, Pandas and NumPy"
            },
            {
                title: "Statistical investigation",
                description: "Inference and regression analysis"
            },
            {
                title: "Robustness assessment",
                description: "Sensitivity analysis"
            },
            {
                title: "Research communication",
                description: "Visualisations and published article"
            }
        ],

        highlights: [

            "End-to-end integration of official national statistical datasets.",

            "Processing of 2,505 electricity indicator records and 75,900 manufacturing indicator records.",

            "Integrated analytical dataset containing 345 monthly observations.",

            "Cloud-based analytical modelling using Google BigQuery.",

            "Reusable SQL views supporting statistical analysis and interactive reporting.",

            "Pearson correlation, lagged relationship analysis and pandemic-period robustness testing.",

            "Interactive four-page Looker Studio business intelligence dashboard."

        ],

        findings: [

            "The full analysis sample of 333 paired monthly growth observations produced a Pearson correlation coefficient of 0.6483.",

            "Excluding 2020 reduced the correlation coefficient to 0.5796 across 321 observations.",

            "Excluding both 2020 and 2021 reduced the correlation coefficient to 0.4611 across 309 observations.",

            "The positive association remained present across all three robustness samples.",

            "Lagged electricity growth correlations declined to 0.4200, 0.2416 and 0.2078 at one, two and three months respectively.",

            "The strongest observed association occurred contemporaneously rather than at longer monthly lags.",

            "Electricity availability growth and manufacturing production growth exhibit historical co-movement, but the analysis does not establish a causal relationship."

        ],

        reproducibility: [

            "Clone the ShadrackHero/gridonomics GitHub repository.",

            "Create an isolated Python 3.11 virtual environment and install dependencies from requirements.txt.",

            "Acquire Statistics South Africa publications P4141 and P3041.2.",

            "Execute the electricity and manufacturing exploration notebooks.",

            "Prepare and validate the historical monthly datasets.",

            "Configure a Google Cloud project with BigQuery access.",

            "Create the gridonomics dataset and load the prepared analytical tables.",

            "Execute the SQL scripts in the sql directory to create the analytical views.",

            "Connect the required BigQuery views to Looker Studio.",

            "Compare the reproduced correlations and visualisations against the documented project results."

        ]
    },

    "student-performance": {

        subtitle:
            "Investigating academic outcomes through statistical inference",

        architecture: [
            {
                title: "Student performance data",
                description: "Academic performance observations"
            },
            {
                title: "Exploratory analysis",
                description: "Python and Pandas"
            },
            {
                title: "Hypothesis testing",
                description: "Statistical inference"
            },
            {
                title: "Regression modelling",
                description: "Multiple regression and coefficient testing"
            },
            {
                title: "Model evaluation",
                description: "Sensitivity analysis and interpretation"
            }
        ],

        highlights: [

            "Application of statistical inference to academic performance analysis.",

            "Exploratory investigation extending beyond descriptive averages.",

            "Statistical hypothesis formulation and testing.",

            "Multiple regression modelling using Python.",

            "Evaluation of individual regression coefficient significance.",

            "Statistical model evaluation and sensitivity analysis.",

            "Research communication through analytical visualisations.",

            "Publication of the analytical notebook on Kaggle."

        ],

        findings: [],

        reproducibility: [

            "Access the published Beyond the Average research notebook on Kaggle.",

            "Review the dataset references and attached notebook inputs.",

            "Create a reproducible Python environment containing the required statistical libraries.",

            "Execute the notebook cells sequentially to reproduce the analytical workflow.",

            "Inspect the descriptive statistics and exploratory visualisations.",

            "Reproduce the statistical hypothesis tests.",

            "Re-estimate the documented regression models.",

            "Compare regression coefficients, statistical significance and model evaluation results.",

            "Review the sensitivity analysis and final research interpretation."
        ]
    },

    "gridonomics": {

        subtitle:
            "Cloud analytics for energy and economic intelligence",

        architecture: [
            {
                title: "Official datasets",
                description: "Statistics South Africa"
            },
            {
                title: "Data preparation",
                description: "Python and Pandas"
            },
            {
                title: "Cloud analytical storage",
                description: "Google BigQuery"
            },
            {
                title: "Analytical views",
                description: "SQL transformations and analysis"
            },
            {
                title: "Interactive reporting",
                description: "Looker Studio"
            }
        ],

        highlights: [
            "Cloud-based analytical workflow",
            "SQL analytical views",
            "Correlation and lagged relationship analysis",
            "Four-page interactive dashboard"
        ],

        findings: [
            "The integrated analytical dataset contains 345 monthly observations, producing 333 paired year-on-year growth observations.",
            "Electricity availability growth and manufacturing production growth exhibit a positive linear association, with a reported Pearson correlation coefficient of 0.6483.",
            "The observed correlation indicates an association between electricity availability and manufacturing performance but does not establish causality."
        ],

        reproducibility: [
            "Review the GitHub repository.",
            "Inspect the data preparation and SQL analytical views.",
            "Review the BigQuery configuration requirements.",
            "Explore the published Looker Studio dashboard."
        ]
    },

    "orderflow": {

        subtitle:
            "Automated data engineering and analytical reporting",

        architecture: [
            {
                title: "Raw transactional data",
                description: "Brazilian e-commerce dataset"
            },
            {
                title: "Pipeline orchestration",
                description: "Python"
            },
            {
                title: "Database staging and transformation",
                description: "SQL and PostgreSQL"
            },
            {
                title: "Validated data warehouse",
                description: "Data quality checks and audit monitoring"
            },
            {
                title: "Business intelligence",
                description: "Power BI dashboards"
            }
        ],

        highlights: [

            "Integration of nine relational source datasets containing 1,650,922 records.",

            "Layered PostgreSQL architecture separating raw, staging, core, analytics and audit operations.",

            "Dimensional warehouse containing four dimensions and three fact tables.",

            "Python orchestration of reusable SQL transformation and validation stages.",

            "Automated primary key, foreign key, orphan detection and reconciliation checks.",

            "Transaction rollback and controlled failure testing.",

            "Repeated execution and row-count stability assessment.",

            "Automated execution through Windows Task Scheduler.",

            "Database-backed execution history and operational monitoring.",

            "Interactive four-page Power BI analytical reporting environment."

        ],

        findings: [

            "Nine relational CSV source datasets containing 1,650,922 records were integrated into the documented PostgreSQL engineering workflow.",

            "The warehouse was structured into four dimension tables and three fact tables to support reusable analytical queries.",

            "A successful local transformation and validation execution completed in approximately 108 seconds.",

            "The validation framework was designed to raise SQL exceptions when critical integrity conditions were violated.",

            "A simulated pipeline failure demonstrated transaction rollback and failed execution recording.",

            "Repeated pipeline execution was assessed through row-count comparisons across seven core warehouse tables.",

            "The scheduled execution returned Windows Task Scheduler result code 0x0, indicating successful task execution.",

            "The audit framework recorded execution status, timestamps, duration and error information.",

            "The analytical warehouse supported four interactive Power BI report pages.",

            "The implementation demonstrates the importance of integrating data quality, transactional integrity and operational observability into analytical infrastructure."

        ],

        reproducibility: [

            "Clone the ShadrackHero/orderflow-data-engineering GitHub repository.",

            "Install Python 3.11 and PostgreSQL 16 or compatible versions.",

            "Create an isolated Python virtual environment.",

            "Install dependencies using requirements.txt.",

            "Configure local database connection parameters using .env.example as a reference.",

            "Download the nine Olist source datasets from Kaggle.",

            "Place the CSV files in the data/raw directory.",

            "Create the PostgreSQL database and initialise the required schemas and tables.",

            "Execute the Python raw ingestion scripts.",

            "Run python/run_pipeline.py to execute the transformation and validation workflow.",

            "Inspect the audit.pipeline_runs table and audit.vw_pipeline_monitoring view.",

            "Execute the rollback test in a controlled development database.",

            "Compare warehouse row counts across repeated pipeline executions.",

            "Open powerbi/OrderFlow_Analytics.pbix using Power BI Desktop.",

            "Update the PostgreSQL connection parameters and refresh the analytical report.",

            "Configure Windows Task Scheduler if automated local execution is required."

        ]
    },

    "za-pulse": {

        subtitle:
            "Provincial public health analytics and reporting",

        architecture: [
            {
                title: "Provincial COVID-19 data",
                description: "South African observations"
            },
            {
                title: "Data preparation",
                description: "Python"
            },
            {
                title: "Data quality assessment",
                description: "Validation and flagged records"
            },
            {
                title: "Analytical warehouse",
                description: "PostgreSQL"
            },
            {
                title: "Interactive reporting",
                description: "Power BI and DAX"
            }
        ],

        highlights: [

            "Integration of historical South African provincial COVID-19 surveillance data and official population estimates.",

            "PostgreSQL warehouse architecture using raw, stg, core and meta schemas.",

            "Fact table designed at province-by-report-date analytical grain.",

            "National aggregation derived from provincial reporting data rather than a separate national fact row.",

            "Explicit handling of the UNKNOWN reporting category.",

            "Population-normalised public health indicators.",

            "Transparent data quality classification retaining historical revisions and inconsistent observations.",

            "DAX-based cumulative, newly reported and moving average measures.",

            "Power BI Import semantic model and interactive analytical reporting.",

            "Validation of dashboard calculations against documented warehouse reference values."

        ],

        findings: [

            "The historical analytical warehouse contains 9,909 fact records covering official reporting dates between 1 March 2020 and 31 December 2022.",

            "The data quality framework identified 61 flagged records, representing approximately 0.62 percent of the fact table.",

            "All flagged records were retained to preserve historical source transparency.",

            "The quality assessment identified 48 confirmed-case revision flags, nine recovery revision flags, three death revision flags and one negative active-case flag.",

            "On 1 July 2021, South Africa had 1,995,556 cumulative confirmed cases and 21,583 newly reported confirmed cases.",

            "Gauteng recorded 662,300 cumulative confirmed cases and 12,806 newly reported cases on the same reference date.",

            "The newly reported case rate was 35.9 per 100,000 nationally and 81.0 per 100,000 in Gauteng.",

            "Gauteng's newly reported case rate was approximately 2.26 times the national rate on the reference date.",

            "National cumulative vaccination doses reached 3,289,900, corresponding to a dose-based population coverage measure of 5.47 percent on 1 July 2021.",

            "The project demonstrates why cumulative counts, newly reported observations, population-normalised indicators and data quality classifications must be interpreted separately."

        ],

        reproducibility: [

            "Clone the ShadrackHero/za-pulse-covid19-analytics GitHub repository.",

            "Review the documented project build logs and repository structure.",

            "Configure a local PostgreSQL 16 environment.",

            "Acquire the historical COVID-19 datasets from the dsfsi/covid19za repository.",

            "Acquire the Statistics South Africa 2021 mid-year population estimates.",

            "Execute the Python notebooks for source inspection and ingestion checks.",

            "Use the documented SQL scripts to initialise the warehouse schemas, dimensions and fact table.",

            "Apply the data transformation and quality classification rules.",

            "Validate the fact table against the documented total of 9,909 records and 61 flagged observations using equivalent historical source versions.",

            "Open the Power BI report contained in the docs directory.",

            "Configure the Power BI Import model to use the local PostgreSQL connection.",

            "Review the documented DAX analytical measures.",

            "Reproduce the reference-date checks for 1 July 2021.",

            "Compare national and Gauteng indicators against docs/day-10-validation.md.",

            "Review the full-series data quality classification results."

        ]
    },


    "hybrid-svir-ml": {

        subtitle:
            "Ongoing postgraduate research in applied mathematics.",

        highlights: [

            "Postgraduate research in mathematical epidemiology.",

            "Integration of mathematical and computational disciplines.",

            "Ongoing investigation within an MSc research programme."

        ],

        architecture: [],

        findings: [],

        reproducibility: []

    },


    "spendwise-sa": {

        subtitle:
            "Full-stack financial transaction analytics",

        architecture: [
            {
                title: "Simulated banking transactions",
                description: "Financial data inputs"
            },
            {
                title: "Relational database",
                description: "PostgreSQL"
            },
            {
                title: "Application programming interface",
                description: "FastAPI"
            },
            {
                title: "Frontend integration",
                description: "JavaScript"
            },
            {
                title: "Financial visualisation",
                description: "Chart.js dashboards"
            }
        ],

        highlights: [

            "Complete database-backed financial analytics application architecture.",

            "Python-based transaction extraction, transformation and categorisation.",

            "PostgreSQL relational database development.",

            "Database connectivity using Psycopg.",

            "REST API development using FastAPI.",

            "JavaScript frontend integration with backend API responses.",

            "Interactive financial visualisations using Chart.js.",

            "Transaction search, filtering and classification review.",

            "Financial transaction category management.",

            "Monthly income, expenditure and classified cash flow analysis.",

            "Privacy-conscious demonstration using fictional financial transaction data."

        ],

        findings: [

            "The implemented architecture integrates financial data processing, relational database storage, REST API responses and interactive frontend reporting.",

            "The PostgreSQL data layer supports structured transaction and category information.",

            "FastAPI provides the interface between financial data services and the JavaScript frontend.",

            "The application supports financial summary cards, transaction statistics and spending distribution visualisations.",

            "The transaction interface supports searching, filtering and reviewing imported financial records.",

            "The category interface supports the review of classified and unclassified transactions.",

            "The financial insights interface presents monthly income, expenditure and net classified cash flow.",

            "Four application interfaces demonstrate the integration of backend development and analytical frontend engineering.",

            "The project demonstrates how structured financial records can be transformed into interactive analytical information without exposing private banking transactions."

        ],

        reproducibility: [

            "Clone the ShadrackHero/spendwise-sa GitHub repository.",

            "Install Python and PostgreSQL.",

            "Create and activate an isolated Python virtual environment.",

            "Install project dependencies using requirements.txt.",

            "Configure database connection parameters in a local .env file.",

            "Create an empty PostgreSQL database named spendwise_db.",

            "Execute sql/schema.sql to initialise database tables and relationships.",

            "Prepare compatible fictional financial transaction records.",

            "Populate the database using the documented processing components and appropriate local configuration.",

            "Start the FastAPI backend using uvicorn src.api.main:app --reload.",

            "Serve the frontend directory using a local development server.",

            "Open the dashboard, transactions, categories and insights interfaces.",

            "Validate API connectivity and financial aggregation outputs.",

            "Compare the application interfaces with the documented repository screenshots."

        ]
    }

};