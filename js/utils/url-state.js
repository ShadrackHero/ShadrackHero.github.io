
/* ==========================================
   PROJECT LIBRARY URL STATE
========================================== */

export const DEFAULT_LIBRARY_STATE = Object.freeze({
    query: "",
    category: "All",
    technology: "All",
    domain: "All",
    featuredOnly: false,
    sort: "default",
    view: "grid"
});


export function readLibraryState() {

    const params = new URLSearchParams(
        window.location.search
    );

    return {
        query: params.get("q") || "",

        category: params.get("category") || "All",

        technology: params.get("technology") || "All",

        domain: params.get("domain") || "All",

        featuredOnly: params.get("featured") === "1",

        sort: params.get("sort") || "default",

        view: params.get("view") === "list"
            ? "list"
            : "grid"
    };
}


export function writeLibraryState(
    state,
    { replace = false } = {}
) {

    const url = new URL(window.location.href);

    const managedKeys = [
        "q",
        "category",
        "technology",
        "domain",
        "featured",
        "sort",
        "view"
    ];

    managedKeys.forEach(key => {
        url.searchParams.delete(key);
    });

    if (state.query.trim()) {
        url.searchParams.set("q", state.query.trim());
    }

    if (state.category !== "All") {
        url.searchParams.set("category", state.category);
    }

    if (state.technology !== "All") {
        url.searchParams.set("technology", state.technology);
    }

    if (state.domain !== "All") {
        url.searchParams.set("domain", state.domain);
    }

    if (state.featuredOnly) {
        url.searchParams.set("featured", "1");
    }

    if (state.sort !== "default") {
        url.searchParams.set("sort", state.sort);
    }

    if (state.view !== "grid") {
        url.searchParams.set("view", state.view);
    }

    if (url.href === window.location.href) return;

    const method = replace
        ? "replaceState"
        : "pushState";

    window.history[method](
        { library: true },
        "",
        url
    );
}
