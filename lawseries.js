const caseGrid = document.getElementById("caseGrid");
const searchInput = document.getElementById("searchInput");
const countryFilter = document.getElementById("countryFilter");
const categoryFilter = document.getElementById("categoryFilter");
const clearFilters = document.getElementById("clearFilters");

const caseCount = document.getElementById("caseCount");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

const articleSection = document.getElementById("articleSection");
const articleContent = document.getElementById("articleContent");

const backToCases = document.getElementById("backToCases");
const downloadAllBtn = document.getElementById("downloadAllBtn");
const articleDownloadBtn = document.getElementById("articleDownloadBtn");

let activeCase = null;


// -------------------------
// HELPERS
// -------------------------

function escapeHTML(value = "") {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


function formatCategory(category) {

    const names = {
        property: "Property & Ownership",
        criminal: "Criminal Law",
        medical: "Medical & Science",
        contracts: "Contracts & Disputes",
        other: "Other Strange Cases"
    };

    return names[category] || "Legal Curiosities";
}


function formatCountry(country) {

    if (country === "nigeria") {
        return "Nigeria";
    }

    return "International";
}


// -------------------------
// SEARCH AND FILTER
// -------------------------

function getFilteredCases() {

    const query = searchInput.value.trim().toLowerCase();

    const country = countryFilter.value;
    const category = categoryFilter.value;

    return lawCases.filter(item => {

        const searchableText = [

            item.title,
            item.subtitle,
            item.caseName,
            item.jurisdiction,
            item.intro,
            item.contributor,
            item.hook,

            ...(item.content || []).map(section =>
                `${section.heading} ${section.text}`
            ),

            ...(item.sources || [])

        ].join(" ").toLowerCase();

        const matchesSearch =
            !query || searchableText.includes(query);

        const matchesCountry =
            country === "all" || item.country === country;

        const matchesCategory =
            category === "all" || item.category === category;

        return matchesSearch && matchesCountry && matchesCategory;
    });
}


// -------------------------
// DISPLAY CASE CARDS
// -------------------------

function renderCases() {

    const cases = getFilteredCases();

    caseGrid.innerHTML = "";

    caseCount.textContent = lawCases.length;

    resultsCount.textContent =
        `${cases.length} case${cases.length === 1 ? "" : "s"} found`;

    emptyState.classList.toggle("hidden", cases.length !== 0);

    cases.forEach(item => {

        const card = document.createElement("article");

        card.className =
            "case-card border border-gray-200 rounded-2xl p-6 flex flex-col bg-white";

        card.innerHTML = `

            <div class="flex items-center justify-between gap-3 mb-5">

                <span class="text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-50 px-3 py-2 rounded-full">
                    ${escapeHTML(formatCountry(item.country))}
                </span>

                <span class="text-xs text-gray-500">
                    ${escapeHTML(item.year || "")}
                </span>

            </div>

            <p class="text-xs text-orange-600 font-semibold mb-3">
                ${escapeHTML(formatCategory(item.category))}
            </p>

            <h3 class="font-serif text-2xl font-bold leading-snug">
                ${escapeHTML(item.title)}
            </h3>

            <p class="text-sm text-gray-500 mt-3 leading-6">
                ${escapeHTML(item.subtitle || "")}
            </p>

            <p class="text-gray-600 text-sm leading-7 mt-5 flex-grow">
                ${escapeHTML(item.intro || "")}
            </p>

          <div class="mt-7 py-5 border-y border-orange-200 space-y-4">

    <div>
        <p class="text-xs uppercase tracking-wider text-gray-500">
            The Case
        </p>

        <p class="font-serif text-xl font-bold mt-1">
            ${escapeHTML(item.caseName || "Case name unavailable")}
            ${item.year ? `(${escapeHTML(item.year)})` : ""}
        </p>
    </div>

    <div>
        <p class="text-xs uppercase tracking-wider text-gray-500">
            Contributor
        </p>

        <p class="font-semibold mt-1">
            ${escapeHTML(item.contributor || "Editorial Team")}
        </p>
    </div>

</div>

                <button
                    class="read-case shrink-0 text-orange-700 font-bold text-sm hover:underline"
                    data-id="${escapeHTML(item.id)}">

                    Read More →

                </button>

            </div>
        `;

        caseGrid.appendChild(card);
    });
}


// -------------------------
// OPEN FULL ARTICLE
// -------------------------

function openCase(id) {

    const item = lawCases.find(entry => entry.id === id);

    if (!item) {
        return;
    }

    activeCase = item;

    const sections = (item.content || []).map(section => `

        <section class="mt-10">

            <h2 class="font-serif text-2xl md:text-3xl font-bold mb-4">
                ${escapeHTML(section.heading)}
            </h2>

            <p class="article-body">
                ${escapeHTML(section.text)}
            </p>

        </section>

    `).join("");

    const sources = (item.sources || []).length
        ? `

            <section class="mt-12 border-t border-orange-200 pt-6">

                <h3 class="font-bold text-lg mb-4">
                    Sources & Further Reading
                </h3>

                <ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">

                    ${item.sources.map(source => `
                        <li>${escapeHTML(source)}</li>
                    `).join("")}

                </ul>

            </section>

        `
        : "";

    articleContent.innerHTML = `

        <p class="text-xs uppercase tracking-[0.25em] font-bold text-orange-600 mb-5">
            ${escapeHTML(formatCountry(item.country))}
            ·
            ${escapeHTML(item.year || "")}
        </p>

        <h1 class="font-serif text-4xl md:text-6xl font-bold leading-tight">
            ${escapeHTML(item.title)}
        </h1>

        <p class="text-gray-500 text-lg leading-8 mt-5">
            ${escapeHTML(item.subtitle || "")}
        </p>

        <div class="mt-7 py-5 border-y border-orange-200">

            <p class="text-xs uppercase tracking-wider text-gray-500">
                The contributor
            </p>

            <p class="font-semibold mt-1">
                ${escapeHTML(item.contributor || "Editorial Team")}
            </p>

        </div>

        <div class="mt-10 bg-white rounded-2xl p-6 md:p-8 border border-orange-100">

            <p class="font-serif italic text-xl md:text-2xl leading-relaxed text-orange-800">
                "${escapeHTML(item.hook || "Every unusual case has a story.")}"
            </p>

            <p class="article-body mt-5">
                ${escapeHTML(item.intro || "")}
            </p>

        </div>

        ${sections}

        <section class="mt-12 bg-white rounded-2xl p-6 md:p-8 border border-orange-200">

            <h2 class="font-serif text-2xl font-bold mb-4">
                The Final Word
            </h2>

            <p class="article-body">
                ${escapeHTML(item.conclusion || "")}
            </p>

        </section>

        <p class="text-xs text-gray-500 mt-8 leading-6">
            This article is intended for educational and informational purposes.
            Verify the cited authorities before relying on this material for legal advice or formal research.
        </p>

        ${sources}

    `;

    articleSection.classList.remove("hidden");

    document.getElementById("cases").classList.add("hidden");

    articleSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// -------------------------
// EVENT LISTENERS
// -------------------------

searchInput.addEventListener("input", renderCases);

countryFilter.addEventListener("change", renderCases);

categoryFilter.addEventListener("change", renderCases);


clearFilters.addEventListener("click", () => {

    searchInput.value = "";

    countryFilter.value = "all";

    categoryFilter.value = "all";

    renderCases();
});


caseGrid.addEventListener("click", event => {

    const button = event.target.closest(".read-case");

    if (!button) {
        return;
    }

    openCase(button.dataset.id);
});


backToCases.addEventListener("click", () => {

    articleSection.classList.add("hidden");

    document.getElementById("cases").classList.remove("hidden");

    document.getElementById("cases").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


downloadAllBtn.addEventListener("click", () => {

    downloadLawPDF(
        lawCases,
        "weird-law-series-collection.pdf"
    );
});


articleDownloadBtn.addEventListener("click", () => {

    if (!activeCase) {
        return;
    }

    const filename = activeCase.id + ".pdf";

    downloadLawPDF(
        [activeCase],
        filename
    );
});


// -------------------------
// INITIALIZE PAGE
// -------------------------

document.getElementById("currentYear").textContent =
    new Date().getFullYear();

renderCases();