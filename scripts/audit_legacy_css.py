
"""
Portfolio Platform
Phase 10.16 — Legacy CSS Dependency Audit

Identifies:
- Legacy-only CSS classes
- Classes shared with modular stylesheets
- References in HTML and JavaScript
- Potentially obsolete selectors
- Unimported modular stylesheets

Read-only operation.
No external dependencies.
"""

import re

from pathlib import Path
from collections import defaultdict


# ==========================================
# CONFIGURATION
# ==========================================

ROOT = Path(__file__).resolve().parent.parent

CSS_DIR = ROOT / "css"

LEGACY_FILE = CSS_DIR / "legacy.css"

MAIN_FILE = CSS_DIR / "main.css"


# ==========================================
# UTILITIES
# ==========================================

def read_file(path):

    return path.read_text(
        encoding="utf-8-sig",
        errors="replace"
    )


def extract_classes(content):

    content = re.sub(
        r"/\*.*?\*/",
        "",
        content,
        flags=re.DOTALL
    )

    classes = set()

    for block in re.findall(
        r"([^{}]+)\{",
        content
    ):

        selector = block.strip()

        if selector.startswith("@"):
            continue

        classes.update(
            re.findall(
                r"\.([a-zA-Z_][a-zA-Z0-9_-]*)",
                selector
            )
        )

    return classes


# ==========================================
# SOURCE FILE DISCOVERY
# ==========================================

def discover_source_files():

    files = []

    homepage = ROOT / "index.html"

    if homepage.exists():
        files.append(homepage)

    for directory in ["pages", "js", "data"]:

        location = ROOT / directory

        if not location.exists():
            continue

        files.extend(location.rglob("*.html"))
        files.extend(location.rglob("*.js"))

    return sorted(set(files))


# ==========================================
# STYLESHEET IMPORT AUDIT
# ==========================================

def get_imported_stylesheets():

    visited = set()

    def visit(path):

        path = path.resolve()

        if path in visited or not path.is_file():
            return

        visited.add(path)

        content = re.sub(
            r"/\*.*?\*/",
            "",
            read_file(path),
            flags=re.DOTALL
        )

        imports = re.findall(
            r"""@import\s+(?:url\(\s*)?["']([^"']+)["']""",
            content
        )

        for item in imports:

            if item.startswith(
                ("http:", "https:", "//")
            ):
                continue

            visit(path.parent / item)

    visit(MAIN_FILE)

    return visited


# ==========================================
# APPLICATION AUDIT
# ==========================================

def main():

    if not LEGACY_FILE.exists():

        print("Legacy stylesheet not found.")

        return

    legacy_classes = extract_classes(
        read_file(LEGACY_FILE)
    )

    imported = get_imported_stylesheets()

    modular_classes = defaultdict(set)

    all_css_files = sorted(
        CSS_DIR.rglob("*.css")
    )

    for path in all_css_files:

        if path.resolve() == LEGACY_FILE.resolve():
            continue

        if path.resolve() not in imported:
            continue

        for class_name in extract_classes(
            read_file(path)
        ):

            modular_classes[class_name].add(
                str(path.relative_to(ROOT))
            )

    source_files = discover_source_files()

    references = defaultdict(set)

    for path in source_files:

        content = read_file(path)

        for class_name in legacy_classes:

            pattern = (
                r"(?<![a-zA-Z0-9_-])"
                + re.escape(class_name)
                + r"(?![a-zA-Z0-9_-])"
            )

            if re.search(pattern, content):

                references[class_name].add(
                    str(path.relative_to(ROOT))
                )

    shared = []

    required_review = []

    obsolete_candidates = []

    for class_name in sorted(legacy_classes):

        if class_name in modular_classes:

            shared.append(class_name)

        elif class_name in references:

            required_review.append(class_name)

        else:

            obsolete_candidates.append(class_name)

    print("=" * 72)
    print("PORTFOLIO - LEGACY CSS DEPENDENCY AUDIT")
    print("=" * 72)

    print(
        f"Legacy file size       : "
        f"{LEGACY_FILE.stat().st_size:,} bytes"
    )

    print(
        f"Legacy CSS classes     : "
        f"{len(legacy_classes)}"
    )

    print(
        f"Shared classes         : "
        f"{len(shared)}"
    )

    print(
        f"Legacy-only referenced : "
        f"{len(required_review)}"
    )

    print(
        f"Obsolete candidates    : "
        f"{len(obsolete_candidates)}"
    )

    print(
        f"Source files inspected : "
        f"{len(source_files)}"
    )

    print()
    print("=" * 72)
    print("SECTION A - LEGACY-ONLY REFERENCED CLASSES")
    print("=" * 72)

    if not required_review:

        print("No legacy-only class references detected.")

    for class_name in required_review:

        print(f"\n.{class_name}")

        for path in sorted(references[class_name]):

            print(f"    Used in: {path}")

    print()
    print("=" * 72)
    print("SECTION B - POTENTIALLY OBSOLETE CLASSES")
    print("=" * 72)

    for class_name in obsolete_candidates:

        print(f"  .{class_name}")

    print()
    print("=" * 72)
    print("SECTION C - SHARED CSS CLASSES")
    print("=" * 72)

    for class_name in shared:

        print(f"\n.{class_name}")

        for path in sorted(
            modular_classes[class_name]
        ):

            print(f"    Defined in: {path}")

    print()
    print("=" * 72)
    print("SECTION D - UNIMPORTED STYLESHEETS")
    print("=" * 72)

    for path in all_css_files:

        if path.resolve() not in imported:

            print(
                f"  {path.relative_to(ROOT)}"
            )

    print()
    print("=" * 72)
    print("AUDIT COMPLETE")
    print("No files were modified.")
    print("=" * 72)


if __name__ == "__main__":

    main()
