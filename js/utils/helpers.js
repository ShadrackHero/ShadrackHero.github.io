
/* ==========================================
   SHARED APPLICATION UTILITIES
========================================== */

// Resolve the website root from this module.
export const SITE_ROOT = new URL("../../", import.meta.url);

// Escape dynamic HTML content.
export function escapeHtml(value = "") {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Normalize searchable text.
export function normalizeText(value = "") {
    return String(value)
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Resolve assets from any page depth.
export function assetUrl(path) {
    if (!path) return "";

    const url = new URL(path, SITE_ROOT);

    return ["http:", "https:"].includes(url.protocol)
        ? url.href
        : "";
}

// Validate external project URLs.
export function safeUrl(value) {
    if (!value) return "";

    try {
        const url = new URL(value);

        return ["http:", "https:"].includes(url.protocol)
            ? url.href
            : "";
    } catch {
        return "";
    }
}

// Safe local storage access.
export function readStorage(key, fallback = null) {
    try {
        return localStorage.getItem(key) ?? fallback;
    } catch {
        return fallback;
    }
}

export function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

// Generate stable URL-friendly identifiers.
export function slugify(value) {
    return normalizeText(value)
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}