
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
            "Multiple economic and labour-market indicators",
            "Statistical inference and regression modelling",
            "Sensitivity analysis",
            "Reproducible research outputs"
        ],

        findings: [

            "Aggregate real GDP exceeded its pre-pandemic baseline by 2.24%, while real GDP per capita remained 5.36% lower.",
            "The employment-to-population ratio declined by 2.70 percentage points.",
            "Consumer prices increased cumulatively by 38.55% between October 2019 and October 2026.",
            "Inflation-adjusted average monthly earnings increased by approximately 0.35% between November 2019 and May 2026.",
            "The comparison of average quarterly GDP growth produced a HAC-robust p-value of 0.210, providing insufficient evidence of a difference at the conventional 5% significance level.",
            "Observed economic output remained below selected historical trend projections, although these comparisons do not establish causation.",
            "Recovery in aggregate production does not necessarily imply equivalent recovery in employment access or material living standards."
        ],

        reproducibility: [

            "Clone the public ShadrackHero/sa-economic-recovery GitHub repository.",

            "Create and activate an isolated Python virtual environment.",

            "Install project dependencies using requirements.txt.",

            "Ensure the required official statistical datasets are available in the data/raw directory.",

            "Open notebooks/01_sa_economic_recovery_analysis.ipynb using Jupyter Notebook.",

            "Execute the notebook sequentially to reproduce the data transformations, statistical analysis and visualisations.",

            "Compare generated analytical outputs with the documented research findings."

        ],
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
            "Hypothesis-driven investigation",
            "Multiple regression modelling",
            "Coefficient significance testing",
            "Sensitivity analysis"
        ],

        findings: [],

        reproducibility: [
            "Open the published Kaggle notebook.",
            "Review the dataset and notebook dependencies.",
            "Execute the analytical workflow and inspect the statistical outputs."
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

        findings: [],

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
            "Automated ETL workflow",
            "PostgreSQL warehouse development",
            "Data quality validation",
            "Transaction rollback",
            "Scheduling and audit monitoring"
        ],

        findings: [],

        reproducibility: [
            "Clone or download the project repository.",
            "Review the documented Python and PostgreSQL requirements.",
            "Configure the database using the repository instructions.",
            "Execute the documented ingestion and transformation workflow.",
            "Inspect the validation results and Power BI outputs."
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
            "Provincial public health analysis",
            "9,909 province-date records",
            "61 flagged records retained for transparency",
            "Relational data modelling and reporting"
        ],

        findings: [],

        reproducibility: [
            "Review the source repository and dataset documentation.",
            "Inspect the Python preparation workflow.",
            "Review the warehouse structure and data quality rules.",
            "Explore the Power BI reporting outputs."
        ]
    },

    "hybrid-svir-ml": {

        subtitle:
            "Mathematical epidemiology and machine learning research",

        architecture: [
            {
                title: "Epidemiological observations",
                description: "Research data inputs"
            },
            {
                title: "Mathematical formulation",
                description: "Deterministic SVIR model"
            },
            {
                title: "Vaccination dynamics",
                description: "Compartmental modelling"
            },
            {
                title: "Machine learning integration",
                description: "Developing hybrid approach"
            },
            {
                title: "Forecasting validation",
                description: "Research in progress"
            }
        ],

        highlights: [
            "Deterministic mathematical modelling",
            "Vaccination dynamics",
            "Machine learning integration",
            "Ongoing forecasting research"
        ],

        findings: [],

        reproducibility: [
            "Review the current research repository.",
            "Inspect the available mathematical formulation.",
            "Review the developing implementation.",
            "Treat forecasting validation as ongoing research."
        ]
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
            "Full-stack application architecture",
            "REST API development",
            "Transaction management",
            "Interactive financial dashboards"
        ],

        findings: [],

        reproducibility: [
            "Review the application repository.",
            "Inspect the database and API configuration instructions.",
            "Configure the development environment.",
            "Run the application using its documented startup procedure."
        ]
    }

};