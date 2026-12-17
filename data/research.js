
/* ==========================================
   SHADRECK NGOMANE
   RESEARCH METADATA REGISTRY
========================================== */

export const researchProfile = {

    headline:
        "Applied Mathematics & Quantitative Research",

    summary:
        "My research interests connect mathematical modelling, statistical inference and computational methods to investigate complex real-world problems.",

    philosophy:
        "Research should be transparent, reproducible and grounded in evidence. I focus on understanding assumptions, evaluating analytical methods and communicating findings responsibly.",

    interests: [

        {
            id: "RES-001",
            icon: "∑",
            title: "Statistical inference",
            description:
                "Hypothesis testing, regression analysis, coefficient significance and evidence-based statistical interpretation.",
            projects: [
                "economic-recovery",
                "student-performance"
            ]
        },

        {
            id: "RES-002",
            icon: "ƒ",
            title: "Mathematical modelling",
            description:
                "Deterministic mathematical models, compartmental systems and computational approaches to complex problems.",
            projects: [
                "hybrid-svir-ml"
            ]
        },

        {
            id: "RES-003",
            icon: "↗",
            title: "Economic intelligence",
            description:
                "Quantitative investigation of economic performance, labour-market indicators and relationships between economic variables.",
            projects: [
                "economic-recovery",
                "gridonomics"
            ]
        },

        {
            id: "RES-004",
            icon: "◎",
            title: "Machine learning",
            description:
                "Exploring the integration of mathematical models and data-driven predictive methods.",
            projects: [
                "hybrid-svir-ml"
            ]
        },

        {
            id: "RES-005",
            icon: "Δ",
            title: "Sensitivity analysis",
            description:
                "Investigating the robustness of analytical findings under alternative assumptions and model specifications.",
            projects: [
                "economic-recovery",
                "student-performance",
                "gridonomics"
            ]
        },

        {
            id: "RES-006",
            icon: "⌘",
            title: "Reproducible research",
            description:
                "Structured computational workflows, documented methodologies and transparent analytical outputs.",
            projects: [
                "economic-recovery",
                "student-performance"
            ]
        }

    ]

};


/* ==========================================
   PUBLICATION METADATA
========================================== */

export const publicationMetadata = {

    "economic-recovery": {

        authors: [
            "Shadreck Ngomane"
        ],

        year: null,

        publicationType:
            "Independent research article",

        peerReviewed: false,

        keywords: [
            "South Africa",
            "Economic recovery",
            "GDP",
            "Employment",
            "Inflation",
            "Statistical inference",
            "Regression"
        ]

    },

    "student-performance": {

        authors: [
            "Shadreck Ngomane"
        ],

        year: null,

        publicationType:
            "Computational research notebook",

        peerReviewed: false,

        keywords: [
            "Education",
            "Academic performance",
            "Hypothesis testing",
            "Multiple regression",
            "Sensitivity analysis"
        ]

    }

};


/* ==========================================
   ONGOING RESEARCH
========================================== */

export const ongoingResearch = [

    {

        projectSlug: "hybrid-svir-ml",

        title:
            "Hybrid SVIR–ML Forecasting",

        researchArea:
            "Mathematical Epidemiology",

        researchQuestion:
            "How can deterministic compartmental modelling and machine learning be integrated to investigate epidemiological forecasting?",

        description:
            "An ongoing investigation combining mathematical epidemiology, vaccination dynamics and machine learning.",

        stages: [

            {
                title: "Research formulation",
                status: "In progress",
                description:
                    "Developing the research problem and mathematical formulation."
            },

            {
                title: "Deterministic modelling",
                status: "Planned",
                description:
                    "Develop and assess the compartmental model."
            },

            {
                title: "Computational implementation",
                status: "Planned",
                description:
                    "Implement the mathematical framework computationally."
            },

            {
                title: "Machine learning integration",
                status: "Planned",
                description:
                    "Investigate hybrid predictive approaches."
            },

            {
                title: "Forecasting validation",
                status: "Planned",
                description:
                    "Evaluate forecasting performance and model limitations."
            }

        ]

    }

];
