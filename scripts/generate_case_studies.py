
"""
Generate static technical case-study entry pages.

Each page is rendered dynamically by the shared
JavaScript case-study controller.
"""

from pathlib import Path
from html import escape
import argparse

ROOT = Path(__file__).resolve().parents[1]

OUTPUT_DIR = ROOT / "pages" / "projects"

PROJECTS = {

    "economic-recovery":
        "Economic Recovery",

    "student-performance":
        "Beyond the Average",

    "gridonomics":
        "Gridonomics",

    "orderflow":
        "OrderFlow",

    "za-pulse":
        "ZA Pulse",

    "hybrid-svir-ml":
        "Hybrid SVIR–ML Forecasting",

    "spendwise-sa":
        "SpendWise SA",

}

TEMPLATE = """<!doctype html>
<html lang="en" data-theme="light">

<head>

    <meta charset="utf-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1">

    <title>{title} | Shadreck Ngomane</title>

    <meta name="description"
          content="Explore the {title} technical case study by Shadreck Ngomane.">

    <meta name="author" content="Shadreck Ngomane">

    <meta name="theme-color" content="#06070a">

    <link rel="canonical"
          href="https://shadrackhero.github.io/pages/projects/{slug}.html">

    <link rel="preconnect"
          href="https://fonts.googleapis.com">

    <link rel="preconnect"
          href="https://fonts.gstatic.com"
          crossorigin>

    <link
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;800&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
        rel="stylesheet">

    <link rel="stylesheet"
          href="../../css/main.css">

</head>

<body data-page="case-study"
      data-project="{slug}">

    <header class="site-header">

        <div class="container nav">

            <a class="brand"
               href="../../index.html"
               aria-label="Shadreck Ngomane, home">

                <span class="brand-mark">SN</span>

                <span class="brand-name">
                    SHADRECK NGOMANE
                </span>

            </a>

            <nav class="nav-links"
                 id="nav-links"
                 aria-label="Main navigation">

                <a href="../../index.html">Home</a>

                <a href="../projects.html"
                   class="active">Projects</a>

                <a href="../../index.html#research">
                    Research
                </a>

                <a href="../../index.html#ecosystem">
                    Toolkit
                </a>

                <a href="../../index.html#about">
                    About
                </a>

                <a href="../../index.html#experience">
                    Experience
                </a>

                <a href="../../index.html#contact">
                    Contact
                </a>

            </nav>

            <div class="nav-actions">

                <button
                    class="theme-toggle"
                    id="theme-toggle"
                    type="button"
                    aria-label="Switch to dark theme"
                    title="Toggle theme">
                </button>

                <button
                    class="menu-toggle"
                    id="menu-toggle"
                    type="button"
                    aria-label="Open navigation"
                    aria-expanded="false"
                    aria-controls="nav-links">
                    &#9776;
                </button>

            </div>

        </div>

    </header>

    <main id="main-content">

        <div id="case-study-root">

            <div class="container section">

                <h1>{title}</h1>

                <p>Loading technical case study...</p>

            </div>

        </div>

        <noscript>

            <div class="container">

                <p>
                    JavaScript is required to display
                    the complete technical case study.
                </p>

                <a href="../projects.html">
                    Return to project library
                </a>

            </div>

        </noscript>

    </main>

    <footer class="site-footer">

        <div class="container">

            <div class="footer-grid">

                <div class="footer-brand">

                    <h3>Shadreck Ngomane</h3>

                    <p>
                        Data engineering, analytics and
                        applied mathematical research.
                    </p>

                </div>

                <div class="footer-column">

                    <h4>Explore</h4>

                    <a href="../../index.html">Home</a>

                    <a href="../projects.html">
                        Project library
                    </a>

                    <a href="../../index.html#research">
                        Research
                    </a>

                </div>

                <div class="footer-column">

                    <h4>Professional</h4>

                    <a href="../../index.html#about">
                        About
                    </a>

                    <a href="../../index.html#experience">
                        Experience
                    </a>

                    <a
                        href="../../assets/documents/cv/Shadreck-Ngomane-CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer">
                        View CV
                    </a>

                </div>

                <div class="footer-column">

                    <h4>Connect</h4>

                    <a href="https://github.com/ShadrackHero"
                       target="_blank"
                       rel="noopener noreferrer">
                        GitHub
                    </a>

                    <a href="https://www.linkedin.com/in/shadreck-ngomane"
                       target="_blank"
                       rel="noopener noreferrer">
                        LinkedIn
                    </a>

                    <a href="https://www.kaggle.com/shadreckherongomane"
                       target="_blank"
                       rel="noopener noreferrer">
                        Kaggle
                    </a>

                    <a href="https://medium.com/@shadrackherot"
                       target="_blank"
                       rel="noopener noreferrer">
                        Medium
                    </a>

                </div>

            </div>

            <div class="footer-bottom">

                <span>
                    &copy; <span id="year"></span>
                    Shadreck Ngomane
                </span>

                <a href="#main-content">
                    Back to top
                </a>

            </div>

        </div>

    </footer>

    <script type="module"
            src="../../js/main.js">
    </script>

</body>

</html>
"""

def generate_pages(force=False):

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    generated = 0
    skipped = 0

    print("\nPORTFOLIO CASE STUDY GENERATOR\n")

    for slug, title in PROJECTS.items():

        output_file = OUTPUT_DIR / f"{slug}.html"

        if (
            output_file.exists()
            and output_file.stat().st_size > 0
            and not force
        ):

            print(f"SKIPPED: {output_file.name}")
            skipped += 1
            continue

        html = TEMPLATE.format(
            slug=escape(slug, quote=True),
            title=escape(title, quote=True)
        )

        output_file.write_text(
            html,
            encoding="utf-8"
        )

        print(f"CREATED: {output_file.name}")

        generated += 1

    print("\nGeneration complete.")
    print(f"Created: {generated}")
    print(f"Skipped: {skipped}")
    print(f"Output: {OUTPUT_DIR}\n")

if __name__ == "__main__":

    parser = argparse.ArgumentParser()

    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite existing case-study pages."
    )

    args = parser.parse_args()

    generate_pages(force=args.force)