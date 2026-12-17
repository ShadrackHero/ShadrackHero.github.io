
"""
Portfolio Platform
Phase 10.14 — Shared Layout Migration

Migrates existing static headers and footers
to reusable JavaScript-powered components.

Default behaviour: dry run.
Use --apply to modify files.

No external dependencies required.
"""

import argparse
import re

from pathlib import Path


# ==========================================
# CONFIGURATION
# ==========================================

ROOT = Path(__file__).resolve().parent.parent

HEADER_PLACEHOLDER = (
    "<header data-site-header></header>"
)

FOOTER_PLACEHOLDER = (
    "<footer data-site-footer></footer>"
)


# ==========================================
# FILE DISCOVERY
# ==========================================

def discover_pages():

    pages = [ROOT / "index.html"]

    pages.extend(
        sorted((ROOT / "pages").rglob("*.html"))
    )

    return [
        page
        for page in pages
        if page.is_file()
    ]


# ==========================================
# SHARED COMPONENT MIGRATION
# ==========================================

def migrate_component(content, tag, marker, replacement):

    if re.search(
        rf"<{tag}\b[^>]*\b{marker}\b",
        content,
        flags=re.IGNORECASE
    ):
        return content, "ALREADY MIGRATED"

    pattern = re.compile(
        rf"<{tag}\b[^>]*>.*?</{tag}\s*>",
        flags=re.IGNORECASE | re.DOTALL
    )

    matches = list(pattern.finditer(content))

    if len(matches) != 1:
        return content, (
            f"MANUAL REVIEW: {len(matches)} elements"
        )

    updated = pattern.sub(
        lambda _: replacement,
        content,
        count=1
    )

    return updated, "MIGRATED"


# ==========================================
# TOP ANCHOR
# ==========================================

def ensure_top_anchor(content):

    if re.search(
        r"""\bid\s*=\s*["']top["']""",
        content,
        flags=re.IGNORECASE
    ):
        return content

    body_pattern = re.compile(
        r"<body\b[^>]*>",
        flags=re.IGNORECASE
    )

    match = body_pattern.search(content)

    if not match:
        return content

    body_tag = match.group(0)

    if re.search(r"\bid\s*=", body_tag):
        return content

    updated_tag = body_tag[:-1] + ' id="top">'

    return (
        content[:match.start()]
        + updated_tag
        + content[match.end():]
    )


# ==========================================
# PAGE PROCESSING
# ==========================================

def migrate_page(path, apply=False):

    original = path.read_text(encoding="utf-8")

    if not original.strip():

        return {
            "file": str(path.relative_to(ROOT)),
            "header": "EMPTY FILE",
            "footer": "EMPTY FILE",
            "changed": False
        }

    content, header_status = migrate_component(
        original,
        "header",
        "data-site-header",
        HEADER_PLACEHOLDER
    )

    content, footer_status = migrate_component(
        content,
        "footer",
        "data-site-footer",
        FOOTER_PLACEHOLDER
    )

    if (
        "MANUAL REVIEW" in header_status
        or "MANUAL REVIEW" in footer_status
    ):
        content = original

    else:
        content = ensure_top_anchor(content)

    changed = content != original

    if apply and changed:

        path.write_text(
            content,
            encoding="utf-8"
        )

    return {
        "file": str(path.relative_to(ROOT)),
        "header": header_status,
        "footer": footer_status,
        "changed": changed
    }


# ==========================================
# APPLICATION ENTRY POINT
# ==========================================

def main():

    parser = argparse.ArgumentParser(
        description="Migrate portfolio shared layouts."
    )

    parser.add_argument(
        "--apply",
        action="store_true",
        help="Write migration changes to HTML files."
    )

    args = parser.parse_args()

    pages = discover_pages()

    print("=" * 72)
    print("PORTFOLIO — SHARED LAYOUT MIGRATION")
    print("=" * 72)

    print(
        "Mode:",
        "APPLY CHANGES" if args.apply else "DRY RUN"
    )

    print(f"HTML pages discovered: {len(pages)}")
    print()

    changed_count = 0
    review_count = 0

    for page in pages:

        result = migrate_page(
            page,
            apply=args.apply
        )

        print(result["file"])

        print(f"  Header : {result['header']}")
        print(f"  Footer : {result['footer']}")

        if (
            "MANUAL REVIEW" in result["header"]
            or "MANUAL REVIEW" in result["footer"]
        ):
            review_count += 1

        if result["changed"]:

            changed_count += 1

            print(
                "  Result :",
                "UPDATED" if args.apply else "WOULD UPDATE"
            )

        else:

            print("  Result : NO CHANGE")

        print()

    print("=" * 72)
    print(f"Pages inspected : {len(pages)}")
    print(f"Pages changed   : {changed_count}")
    print(f"Manual reviews  : {review_count}")
    print("=" * 72)

    if not args.apply:

        print()
        print("Dry run complete. No files modified.")
        print("Review results before using --apply.")


if __name__ == "__main__":
    main()
