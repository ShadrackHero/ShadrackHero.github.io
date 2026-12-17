
"""
SHADRECK NGOMANE
Professional Portfolio Platform

Phase 10.17 - Static Architecture Validator

Usage:
    python scripts/validate_site.py

Dependencies:
    Python standard library only.

Exit codes:
    0 - No validation errors
    1 - Validation errors detected
"""

import re
import sys

from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

# ==========================================
# CONFIGURATION
# ==========================================

ROOT = Path(__file__).resolve().parent.parent

ERRORS = []
WARNINGS = []

HTML_CACHE = {}

# ==========================================
# REPORTING
# ==========================================

def relative(path):

    try:
        return str(path.relative_to(ROOT))

    except ValueError:
        return str(path)

def error(path, message):

    ERRORS.append(
        f"{relative(path)}: {message}"
    )

def warning(path, message):

    WARNINGS.append(
        f"{relative(path)}: {message}"
    )

def read_file(path):

    return path.read_text(
        encoding="utf-8-sig"
    )

# ==========================================
# HTML PARSER
# ==========================================

class PortfolioHTMLParser(HTMLParser):

    def __init__(self):

        super().__init__(
            convert_charrefs=True
        )

        self.ids = []
        self.references = []

        self.title = False
        self.description = False
        self.viewport = False
        self.canonical = False

        self.page = None

        self.headers = 0
        self.footers = 0

        self.main_script = False

    def handle_starttag(self, tag, attrs):

        attrs = dict(attrs)

        element_id = attrs.get("id")

        if element_id:
            self.ids.append(element_id)

        if tag == "title":
            self.title = True

        if tag == "meta":

            name = attrs.get("name", "").lower()

            if name == "description":
                self.description = bool(
                    attrs.get("content")
                )

            if name == "viewport":
                self.viewport = True

        if tag == "link":

            if attrs.get("rel") == "canonical":
                self.canonical = True

        if tag == "body":
            self.page = attrs.get("data-page")

        if tag == "header":

            if "data-site-header" in attrs:
                self.headers += 1

        if tag == "footer":

            if "data-site-footer" in attrs:
                self.footers += 1

        if tag == "script":

            src = attrs.get("src") or ""

            if (
                src.endswith("js/main.js")
                and attrs.get("type") == "module"
            ):
                self.main_script = True

        for attribute in ("href", "src", "poster"):

            value = attrs.get(attribute)

            if value:

                self.references.append(
                    (tag, attribute, value)
                )

    def handle_startendtag(self, tag, attrs):

        self.handle_starttag(tag, attrs)

# ==========================================
# HTML DISCOVERY
# ==========================================

def discover_html():

    files = []

    homepage = ROOT / "index.html"

    if homepage.is_file():
        files.append(homepage)

    else:
        error(homepage, "Homepage missing.")

    pages = ROOT / "pages"

    if pages.exists():

        files.extend(
            sorted(pages.rglob("*.html"))
        )

    return files

def parse_html(path):

    if path in HTML_CACHE:
        return HTML_CACHE[path]

    parser = PortfolioHTMLParser()

    parser.feed(
        read_file(path)
    )

    HTML_CACHE[path] = parser

    return parser

# ==========================================
# LOCAL PATH RESOLUTION
# ==========================================

def resolve_reference(source, value):

    value = value.strip()

    if not value:
        return None, ""

    if value.startswith("//"):
        return None, ""

    try:
        url = urlsplit(value)

    except ValueError:

        error(
            source,
            f"Malformed URL: {value}"
        )

        return None, ""

    if url.scheme or url.netloc:
        return None, ""

    local_path = unquote(url.path)

    fragment = unquote(url.fragment)

    if not local_path:

        target = source

    elif local_path.startswith("/"):

        target = (
            ROOT / local_path.lstrip("/")
        ).resolve()

    else:

        target = (
            source.parent / local_path
        ).resolve()

    if not target.is_relative_to(ROOT):

        error(
            source,
            f"Path escapes repository: {value}"
        )

        return None, ""

    if target.is_dir():

        target = target / "index.html"

    return target, fragment

def has_exact_case(target):

    try:

        parts = target.relative_to(ROOT).parts

        current = ROOT

        for part in parts:

            actual_names = {
                item.name
                for item in current.iterdir()
            }

            if part not in actual_names:
                return False

            current = current / part

        return True

    except (OSError, ValueError):

        return False

# ==========================================
# LINK VALIDATION
# ==========================================

def validate_reference(source, value):

    target, fragment = resolve_reference(
        source,
        value
    )

    if target is None:
        return

    if not target.is_file():

        error(
            source,
            f"Missing local resource: {value}"
        )

        return

    if not has_exact_case(target):

        error(
            source,
            f"Filename case mismatch: {value}"
        )

    if (
        fragment
        and target.suffix.lower() == ".html"
    ):

        parser = parse_html(target)

        if fragment not in parser.ids:

            warning(
                source,
                f"Fragment not found in static HTML: {value}"
            )

# ==========================================
# HTML VALIDATION
# ==========================================

def validate_html(path):

    content = read_file(path)

    if not content.strip():

        error(path, "Empty HTML file.")

        return

    parser = parse_html(path)

    duplicates = [

        name
        for name, count
        in Counter(parser.ids).items()
        if count > 1

    ]

    for name in duplicates:

        error(
            path,
            f"Duplicate HTML ID: {name}"
        )

    if not parser.title:
        warning(path, "Missing page title.")

    if not parser.description:
        warning(path, "Missing meta description.")

    if not parser.viewport:
        error(path, "Missing viewport metadata.")

    if not parser.canonical:
        warning(path, "Missing canonical URL.")

    if not parser.page:
        error(path, "Missing data-page attribute.")

    if parser.headers != 1:

        error(
            path,
            "Expected exactly one shared header."
        )

    if parser.footers != 1:

        error(
            path,
            "Expected exactly one shared footer."
        )

    if not parser.main_script:

        error(
            path,
            "Missing main.js module entry point."
        )

    for tag, attribute, value in parser.references:

        validate_reference(
            path,
            value
        )

# ==========================================
# CSS VALIDATION
# ==========================================

CSS_IMPORT_PATTERN = re.compile(

    r"""@import\s+(?:url\(\s*)?["']([^"']+)["']"""

)

CSS_URL_PATTERN = re.compile(

    r"""url\(\s*["']?([^"')]+)["']?\s*\)"""

)

def validate_css(path):

    content = read_file(path)

    content = re.sub(

        r"/\*.*?\*/",
        "",
        content,
        flags=re.DOTALL

    )

    imports = CSS_IMPORT_PATTERN.findall(
        content
    )

    for item, count in Counter(imports).items():

        if count > 1:

            warning(
                path,
                f"Duplicate CSS import: {item}"
            )

    references = set(imports)

    references.update(
        CSS_URL_PATTERN.findall(content)
    )

    for value in sorted(references):

        if value.startswith("#"):
            continue

        validate_reference(
            path,
            value.strip()
        )

# ==========================================
# JAVASCRIPT IMPORT VALIDATION
# ==========================================

JS_IMPORT_PATTERN = re.compile(

    r"""(?:\bfrom\s+|\bimport\s*|\bimport\s*\(\s*)"""
    r"""["']([^"']+)["']"""

)

def validate_javascript(path):

    content = read_file(path)

    for reference in set(
        JS_IMPORT_PATTERN.findall(content)
    ):

        if reference.startswith(
            ("./", "../", "/")
        ):

            validate_reference(
                path,
                reference
            )

# ==========================================
# APPLICATION
# ==========================================

def main():

    html_files = discover_html()

    css_files = sorted(
        (ROOT / "css").rglob("*.css")
    )

    js_files = sorted({

        *(ROOT / "js").rglob("*.js"),

        *(ROOT / "data").rglob("*.js")

    })

    print("=" * 72)
    print("PORTFOLIO - FINAL ARCHITECTURE VALIDATION")
    print("=" * 72)

    print()

    print("Validating HTML...")

    for path in html_files:
        validate_html(path)

    print("Validating CSS...")

    for path in css_files:
        validate_css(path)

    print("Validating JavaScript imports...")

    for path in js_files:
        validate_javascript(path)

    print()

    print("=" * 72)
    print("VALIDATION SUMMARY")
    print("=" * 72)

    print(f"HTML pages      : {len(html_files)}")

    print(f"CSS files       : {len(css_files)}")

    print(f"JavaScript files: {len(js_files)}")

    print(
        f"Files inspected : "
        f"{len(html_files) + len(css_files) + len(js_files)}"
    )

    print(f"Errors          : {len(ERRORS)}")

    print(f"Warnings        : {len(WARNINGS)}")

    if ERRORS:

        print("\nERRORS")

        for item in ERRORS:
            print(f"  [ERROR] {item}")

    if WARNINGS:

        print("\nWARNINGS")

        for item in WARNINGS:
            print(f"  [WARNING] {item}")

    print()

    if ERRORS:

        print("STATUS: FAILED")

        return 1

    print("STATUS: PASSED")

    print("No blocking static validation errors.")

    return 0

if __name__ == "__main__":

    sys.exit(main())