// ==========================================
// CLUB DATA
// Edit a club here and every page that uses it updates.
// Leave assists/minutes out (or null) to hide those boxes.
// ==========================================

const CLUBS = {
    sporting: {
        name: "Sporting CP", years: "2002–2003", short: "Sporting",
        apps: 33, goals: 5,
        trophies: ["1× Portuguese Super Cup"],
        transfer: "Ronaldo left Sporting CP in 2003 and joined Manchester United.",
        fee: "£12.24 million",
        joined: "Ronaldo developed through Sporting CP's youth academy before making his senior-team debut.",
        left: "After impressing against Manchester United, Ronaldo earned a move to the English club in 2003."
    },
    manchester1: {
        name: "Manchester United", years: "2003–2009", short: "Man Utd (1st)",
        apps: 292, goals: 118,
        trophies: ["3× Premier League", "1× FA Cup", "2× League Cup", "1× UEFA Champions League", "1× FIFA Club World Cup", "2× Community Shield"],
        transfer: "Ronaldo joined Manchester United from Sporting CP in 2003.",
        fee: "£12.24 million",
        joined: "Manchester United manager Sir Alex Ferguson was impressed by Ronaldo's performance against United and wanted to bring the young Portuguese winger to Old Trafford.",
        left: "After becoming one of the world's best players, Ronaldo moved to Real Madrid in 2009 for a new chapter in his career."
    },
    madrid: {
        name: "Real Madrid", years: "2009–2018", short: "Real Madrid",
        apps: 438, goals: 450,
        trophies: ["4× UEFA Champions League", "2× La Liga", "2× Copa del Rey", "2× Spanish Super Cup", "3× UEFA Super Cup", "3× FIFA Club World Cup"],
        transfer: "Ronaldo joined Real Madrid from Manchester United in 2009.",
        fee: "£80 million",
        joined: "Real Madrid gave Ronaldo the opportunity to play for one of the biggest clubs in football and compete for major trophies.",
        left: "After nine seasons in Madrid, Ronaldo left Real Madrid in 2018 and moved to Juventus for a new challenge in Italian football."
    },
    juventus: {
        name: "Juventus", years: "2018–2021", short: "Juventus",
        apps: 134, goals: 101,
        trophies: ["2× Serie A", "1× Coppa Italia", "2× Italian Super Cup"],
        transfer: "Ronaldo joined Juventus in 2018 after leaving Real Madrid.",
        fee: "€100 million",
        joined: "Ronaldo wanted a new challenge and the chance to compete for major trophies in Italian football.",
        left: "After three seasons in Turin, Ronaldo returned to Manchester United in 2021."
    },
    manchester2: {
        name: "Manchester United", years: "2021–2022", short: "Man Utd (2nd)",
        apps: 54, goals: 27,
        trophies: ["No major team trophy"],
        transfer: "Ronaldo returned to Manchester United from Juventus in 2021.",
        fee: "€15 million initial fee",
        joined: "Ronaldo returned to the club where he had developed into a global superstar, reuniting with Manchester United and its supporters.",
        left: "Ronaldo left Manchester United in November 2022 after the two sides mutually agreed to end his contract."
    },
    alnassr: {
        name: "Al-Nassr", years: "2023–Present", short: "Al-Nassr",
        apps: 164, goals: 141,
        trophies: ["1× Arab Club Champions Cup — 2023", "1× Roshn Saudi League — 2025–26"],
        transfer: "Ronaldo joined Al-Nassr after leaving Manchester United in December 2022.",
        fee: "Free transfer",
        extra: {
            title: "📊 2025–26 SEASON",
            paragraphs: [
                "<strong>Saudi Pro League:</strong> 30 appearances and 28 goals.",
                "Al-Nassr finished the season as Saudi Arabian champions, ending a seven-year wait for the league title.",
                "Ronaldo scored twice in the final match against Damac as Al-Nassr won 4–1 and secured the title."
            ]
        },
        joined: "Ronaldo began a new chapter of his career in Saudi Arabia after leaving Manchester United.",
        leftTitle: "🚪 CURRENT STATUS",
        left: "As of December 2026 he is still at Al-Nassr and has scored 141 goals for the club.",}
};


// ==========================================
// SMALL HELPERS
// ==========================================

// Marks the page as "JS is running" so CSS can safely
// hide cards for the scroll-reveal animation.
document.documentElement.classList.add("js");

const statBox = (value, label) =>
    `<div><strong>${value}</strong><span>${label}</span></div>`;

const section = (title, body) =>
    `<div class="club-section"><h3>${title}</h3>${body}</div>`;


// ==========================================
// CAREER PAGE — CLUB DETAILS
// ==========================================

function showClub(key) {
    const details = document.getElementById("club-details");
    const c = CLUBS[key];
    if (!details || !c) return;

    const stats = [
        statBox(c.apps, "Appearances"),
        statBox(c.goals, "Goals"),
        statBox((c.goals / c.apps).toFixed(2), "Goals per game"),
        c.assists != null ? statBox(c.assists, "Assists") : "",
        c.minutes != null ? statBox(c.minutes, "Minutes") : ""
    ].join("");

    details.innerHTML = `
        <h2>${c.name}</h2>
        <p class="club-years">${c.years}</p>

        <div class="stats-grid">${stats}</div>

        ${section("🏆 TROPHIES", `<ul>${c.trophies.map(t => `<li>${t}</li>`).join("")}</ul>`)}

        ${section("💰 TRANSFER", `
            <p>${c.transfer}</p>
            <p><strong>${c.fee === "Free transfer" ? "Transfer fee:" : "Reported transfer fee:"}</strong> ${c.fee}</p>`)}

        ${c.extra ? section(c.extra.title, c.extra.paragraphs.map(p => `<p>${p}</p>`).join("")) : ""}

        ${section("📖 WHY HE JOINED", `<p>${c.joined}</p>`)}

        ${section(c.leftTitle || "🚪 WHY HE LEFT", `<p>${c.left}</p>`)}
    `;

    // restart the fade-in animation
    details.style.animation = "none";
    void details.offsetWidth;
    details.style.animation = "";

    setTimeout(() => details.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}


// ==========================================
// STATISTICS PAGE — BAR CHARTS (built from CLUBS)
// ==========================================

function buildBars(containerId, field) {
    const box = document.getElementById(containerId);
    if (!box) return;

    const keys = Object.keys(CLUBS);
    const max = Math.max(...keys.map(k => CLUBS[k][field]));

    box.innerHTML = keys.map(k => {
        const v = CLUBS[k][field];
        return `
            <div class="bar-row">
                <span class="bar-label">${CLUBS[k].short}</span>
                <div class="bar-track">
                    <div class="bar-fill" data-width="${(v / max * 100).toFixed(1)}"></div>
                </div>
                <span class="bar-value">${v}</span>
            </div>`;
    }).join("");
}

buildBars("goals-chart", "goals");
buildBars("apps-chart", "apps");

const ratioBox = document.getElementById("ratio-table");
if (ratioBox) {
    ratioBox.innerHTML = Object.keys(CLUBS).map(k => {
        const c = CLUBS[k];
        return `<div class="ratio-row">
            <span>${c.name} <small>${c.years}</small></span>
            <strong>${(c.goals / c.apps).toFixed(2)}</strong>
        </div>`;
    }).join("");
}

const totalGoalsEl = document.getElementById("total-club-goals");
if (totalGoalsEl) {
    const all = Object.values(CLUBS);
    // the count-up animation at the bottom of this file reads data-count
    totalGoalsEl.dataset.count = all.reduce((s, c) => s + c.goals, 0);
    document.getElementById("total-club-apps").dataset.count = all.reduce((s, c) => s + c.apps, 0);
}

const timelineBox = document.getElementById("career-timeline");
if (timelineBox) {
    timelineBox.innerHTML = Object.values(CLUBS).map(c => `
        <div class="timeline-item">
            <strong>${c.years.slice(0, 4)}</strong>
            <div>
                <h3>${c.name}</h3>
                <p>${c.years} · ${c.apps} appearances · ${c.goals} goals</p>
            </div>
        </div>`).join("");
}


// ==========================================
// SCROLL REVEAL
// Adds "is-visible" to cards the first time they scroll
// into view; style.css handles the fade/slide.
// ==========================================

const revealSelectors = [
    ".stat-card", ".club-card", ".achievement-number", ".trophy-card",
    ".record-card", ".moment-card", ".international-card > div",
    ".award-row", ".bar-row", ".ratio-row", ".timeline-item"
];

const revealTargets = document.querySelectorAll(revealSelectors.join(", "));

if (revealTargets.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            // grow any bar inside/at this element
            const fill = entry.target.querySelector(".bar-fill");
            if (fill) fill.style.width = fill.dataset.width + "%";
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => revealObserver.observe(el));
} else {
    revealTargets.forEach(el => {
        el.classList.add("is-visible");
        const fill = el.querySelector(".bar-fill");
        if (fill) fill.style.width = fill.dataset.width + "%";
    });
}


// ==========================================
// MOMENTS PAGE — YOUR VIDEO LIST
//
// Quick way: just write the file name (with or without .mp4):
//     "VID_20261111_225437_080",
//
// Later, when you want a title / team / year, swap that line for:
//     { file: "VID_20261111_225437_080", team: "madrid", title: "Bicycle kick", year: 2018 },
//
//   team:  sporting | manchester | madrid | juventus | alnassr | portugal
//   (team, title and year are all optional)
//
// The page builds the cards by itself. A file that isn't in the
// "videos" folder (or can't be played) is skipped, and filter
// buttons only appear once you've given clips a team.
// ==========================================

const TEAMS = {
    sporting:   "Sporting CP",
    manchester: "Man United",
    madrid:     "Real Madrid",
    juventus:   "Juventus",
    alnassr:    "Al-Nassr",
    portugal:   "Portugal"
};

const VIDEOS = [
    "VID_20261111_225437_080",
    "VID_20261111_225440_596",
    "VID_20261111_225443_110",
    "VID_20261111_225444_496",
    "VID_20261111_225448_278",
    "VID_20261111_225504_159",
    "VID_20261111_225506_714",
    "VID_20261111_225509_525",
    "VID_20261111_225511_949",
    "VID_20261111_225514_757",
    "VID_20261111_225517_991",
    "VID_20261111_225520_047",
    "VID_20261111_225524_013",
    "VID_20261111_225527_310",
    "VID_20261111_225529_996",
    "VID_20261111_225544_592",
    "VID_20261111_230620_657",
    "VID_20261111_230625_761",
    "VID_20261111_230629_458",
    "VID_20261111_230632_495",
    "VID_20261111_230635_502",
    "VID_20261111_230638_661",
    "VID_20261111_230641_582",
    "VID_20261111_230643_765",
    "VID_20261111_230647_444",
    "VID_20261111_230656_396"
];


// ==========================================
// MOMENTS PAGE — BUILD CARDS, FILTERS
// ==========================================

const clipGrid = document.getElementById("clip-grid");

if (clipGrid) {

    const filterBox = document.getElementById("clip-filters");
    const emptyMsg  = document.getElementById("clip-empty");
    const loaded    = {};          // team -> number of clips that really exist
    let   total     = 0;
    let   failed    = 0;

    function buildFilters() {
        const teams = Object.keys(TEAMS).filter(t => loaded[t]);

        // no clip has a team yet -> no filter buttons
        if (!teams.length) { filterBox.innerHTML = ""; return; }

        filterBox.innerHTML =
            `<button class="filter-btn active" data-filter="all">ALL (${total})</button>` +
            teams.map(t => `<button class="filter-btn" data-filter="${t}">${TEAMS[t].toUpperCase()} (${loaded[t]})</button>`).join("");

        const buttons = filterBox.querySelectorAll(".filter-btn");
        buttons.forEach(btn => btn.addEventListener("click", () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const team = btn.dataset.filter;
            clipGrid.querySelectorAll(".clip-card[data-ready]").forEach(card => {
                card.hidden = !(team === "all" || card.dataset.team === team);
            });
        }));
    }

    // ---------- label helper: open moments.html?edit ----------
    const EDIT = /[?&]edit\b/.test(location.search);
    const editable = [];

    if (EDIT) {
        const bar = document.createElement("div");
        bar.className = "edit-bar";
        bar.innerHTML = `
            <p><strong>LABEL MODE.</strong> Pick a team, title and year for each clip, then copy the list into the VIDEOS array in script.js.</p>
            <button class="game-btn" id="edit-copy">COPY VIDEOS LIST</button>
            <textarea id="edit-out" readonly rows="8" hidden></textarea>`;
        clipGrid.before(bar);
        bar.querySelector("#edit-copy").addEventListener("click", async () => {
            const lines = editable.filter(x => x.card.dataset.ready).map(({ v }) => {
                const parts = [`file: "${v.file}"`];
                if (v.team) parts.push(`team: "${v.team}"`);
                if (v.title) parts.push(`title: "${String(v.title).replace(/"/g, "'")}"`);
                if (v.year) parts.push(`year: ${/^\d+$/.test(v.year) ? v.year : `"${v.year}"`}`);
                return `    { ${parts.join(", ")} },`;
            }).join("\n");
            const out = bar.querySelector("#edit-out");
            out.value = lines; out.hidden = false;
            try { await navigator.clipboard.writeText(lines); out.placeholder = ""; bar.querySelector("#edit-copy").textContent = "COPIED!"; }
            catch (e) { out.select(); }
            setTimeout(() => { bar.querySelector("#edit-copy").textContent = "COPY VIDEOS LIST"; }, 1800);
        });
    }

    function addEditor(card, v) {
        const f = document.createElement("div");
        f.className = "clip-edit";
        f.innerHTML = `
            <select aria-label="Team"><option value="">(no team)</option>${Object.keys(TEAMS).map(t => `<option value="${t}" ${v.team === t ? "selected" : ""}>${TEAMS[t]}</option>`).join("")}</select>
            <input placeholder="Title" aria-label="Title" value="${v.title || ""}">
            <input placeholder="Year" aria-label="Year" inputmode="numeric" value="${v.year || ""}">`;
        const [sel, title, year] = f.querySelectorAll("select, input");
        sel.addEventListener("change", () => {
            v.team = sel.value;
            card.dataset.team = sel.value;
            const tag = card.querySelector(".clip-team");
            tag.textContent = (TEAMS[sel.value] || "").toUpperCase();
            tag.hidden = !sel.value;
        });
        title.addEventListener("input", () => { v.title = title.value.trim(); });
        year.addEventListener("input", () => { v.year = year.value.trim(); });
        card.appendChild(f);
        editable.push({ card, v });
    }

    VIDEOS.forEach(entry => {
        const v = typeof entry === "string" ? { file: entry } : entry;

        const card = document.createElement("article");
        card.className = "clip-card";
        card.dataset.team = v.team || "";
        card.hidden = true;                       // stays hidden until the file is found

        const hasInfo = v.title || v.year;
        card.innerHTML = `
            <div class="clip-media" role="button" tabindex="0" aria-label="Play ${v.title || "clip"} full screen">
                <video muted loop playsinline preload="metadata"></video>
                <span class="clip-team" ${v.team ? "" : "hidden"}>${(TEAMS[v.team] || v.team || "").toUpperCase()}</span>
            </div>
            <div class="clip-info" ${hasInfo ? "" : "hidden"}>
                ${v.year ? `<span class="moment-year">${v.year}</span>` : ""}
                ${v.title ? `<h3>${v.title}</h3>` : ""}
            </div>`;

        const media = card.querySelector(".clip-media");
        const video = card.querySelector("video");

        // No extension written? Try .mp4, then .mov, then .webm.
        const exts = /\.[a-z0-9]{2,4}$/i.test(v.file) ? [""] : [".mp4", ".mov", ".webm"];
        let tryIndex = 0;
        let currentSrc = "";

        const load = () => {
            currentSrc = `videos/${v.file}${exts[tryIndex]}`;
            video.src = `${currentSrc}#t=0.5`;    // "#t=0.5" = show a frame as the thumbnail
        };

        video.addEventListener("loadedmetadata", () => {
            card.hidden = false;
            card.dataset.ready = "1";
            if (v.team) loaded[v.team] = (loaded[v.team] || 0) + 1;
            total++;
            if (emptyMsg) emptyMsg.hidden = true;
            buildFilters();
        });

        // missing / unplayable file -> try the next extension, else drop the card
        video.addEventListener("error", () => {
            tryIndex++;
            if (tryIndex < exts.length) { load(); return; }

            // MediaError codes: 3 = can't decode, 4 = file missing OR format/codec not supported
            console.warn("Clip failed:", v.file, "error code:", video.error && video.error.code);
            card.remove();
            failed++;
            if (failed === VIDEOS.length && emptyMsg) {
                emptyMsg.textContent = "NONE OF THE CLIPS COULD LOAD — OPEN THIS PAGE IN CHROME OR EDGE (VIA LIVE SERVER) AND CHECK THE CONSOLE (F12)";
            }
        });

        media.addEventListener("mouseenter", () => video.play().catch(() => {}));
        media.addEventListener("mouseleave", () => { video.pause(); video.currentTime = 0.5; });

        const open = () => openLightbox(currentSrc, "", v.title);
        media.addEventListener("click", open);
        media.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
        });

        load();
        clipGrid.appendChild(card);
        if (EDIT) addEditor(card, v);
    });
}

// Lightbox
function openLightbox(src, poster, title, isImage) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    const media = isImage
        ? `<img src="${src}" alt="${title || ""}">`
        : `<video controls autoplay playsinline ${poster ? `poster="${poster}"` : ""} src="${src}" aria-label="${title || "Moment video"}"></video>`;
    box.innerHTML = `
        <button class="lightbox-close" aria-label="Close">✕</button>
        ${media}`;
    document.body.appendChild(box);
    document.body.style.overflow = "hidden";

    const close = () => {
        box.remove();
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKey);
    };
    const onKey = e => { if (e.key === "Escape") close(); };

    box.addEventListener("click", e => { if (e.target === box || e.target.classList.contains("lightbox-close")) close(); });
    document.addEventListener("keydown", onKey);
    box.querySelector(".lightbox-close").focus();
}

// ==========================================
// COUNT-UP NUMBERS
// Any element with data-count="123" counts up from 0
// the first time it scrolls into view.
// ==========================================

function countUp(el) {
    const target = +el.dataset.count;
    const t0 = performance.now();
    const tick = now => {
        const p = Math.min(1, (now - t0) / 1400);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const counters = document.querySelectorAll("[data-count]");
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (counters.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
        const countObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                countUp(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.4 });
        counters.forEach(c => countObserver.observe(c));
    } else {
        counters.forEach(c => { c.textContent = c.dataset.count; });
    }
}


// ==========================================
// NAV: MOBILE MENU + SEARCH
// ==========================================

const SEARCH_INDEX = [
    { t: "Home", u: "index.html", k: "legacy hero facts did you know" },
    { t: "Career", u: "career.html", k: "clubs journey sporting manchester united real madrid juventus al-nassr" },
    { t: "Achievements", u: "achievements.html", k: "records awards ballon d'or champions league golden shoe" },
    { t: "Records", u: "achievements.html", k: "record book goals appearances" },
    { t: "Portugal national team", u: "portugal.html", k: "euro 2016 nations league world cup caps international goals" },
    { t: "Statistics", u: "statistics.html", k: "goals appearances charts numbers goals per game" },
    { t: "Career timeline", u: "statistics.html", k: "years journey history" },
    { t: "Compare clubs", u: "statistics.html#compare", k: "head to head versus stats" },
    { t: "Trophy cabinet", u: "trophies.html", k: "trophies titles awards ballon d'or premier league la liga serie a" },
    { t: "Penalty shootout", u: "games.html#penalty", k: "game football goalkeeper shoot" },
    { t: "CR7 quiz", u: "games.html#quiz", k: "game questions trivia" },
    { t: "Memory match", u: "games.html#memory", k: "game pairs cards photos" },
    { t: "Guess the club", u: "games.html#guess", k: "game photos which club" },
    { t: "Club cards", u: "games.html#cards", k: "flip stats cards" },
    { t: "Moments: clips", u: "moments.html", k: "videos clips edits tiktok" },
    { t: "Moments: photo gallery", u: "moments.html#photos", k: "photos pictures images" }
];

(function navTools() {
    const nav = document.querySelector("nav");
    if (!nav) return;
    const links = nav.querySelector("div");

    const burger = document.createElement("button");
    burger.className = "nav-toggle";
    burger.setAttribute("aria-label", "Menu");
    burger.setAttribute("aria-expanded", "false");
    burger.innerHTML = "<span></span><span></span><span></span>";
    nav.insertBefore(burger, links);
    burger.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        burger.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open);
    });

    const sb = document.createElement("button");
    sb.className = "nav-search";
    sb.setAttribute("aria-label", "Search the site");
    sb.textContent = "Search";
    links.appendChild(sb);
    sb.addEventListener("click", openSearch);

    document.addEventListener("keydown", e => {
        const typing = /input|textarea|select/i.test(document.activeElement.tagName);
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
        else if (e.key === "/" && !typing) { e.preventDefault(); openSearch(); }
    });
})();

function openSearch() {
    if (document.querySelector(".search-overlay")) return;
    const box = document.createElement("div");
    box.className = "search-overlay";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = `
        <div class="search-box">
            <input type="search" placeholder="Search the site..." aria-label="Search the site" autocomplete="off">
            <ul class="search-results"></ul>
        </div>`;
    document.body.appendChild(box);

    const input = box.querySelector("input");
    const list = box.querySelector(".search-results");
    let shown = [], sel = 0;

    function render() {
        const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
        shown = SEARCH_INDEX.filter(p => words.every(w => (p.t + " " + p.k).toLowerCase().includes(w))).slice(0, 8);
        sel = 0;
        list.innerHTML = shown.length
            ? shown.map((p, i) => `<li class="${i === sel ? "sel" : ""}"><a href="${p.u}">${p.t}<small>${p.u.replace(".html", "")}</small></a></li>`).join("")
            : `<li><a href="#" tabindex="-1">No results<small>Try "goals", "quiz" or "Madrid"</small></a></li>`;
    }
    const mark = () => list.querySelectorAll("li").forEach((li, i) => li.classList.toggle("sel", i === sel));

    const close = () => { box.remove(); document.removeEventListener("keydown", onKey); };
    function onKey(e) {
        if (e.key === "Escape") close();
        else if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); mark(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
        else if (e.key === "Enter" && shown[sel]) { location.href = shown[sel].u; close(); }
    }
    document.addEventListener("keydown", onKey);
    box.addEventListener("click", e => { if (e.target === box) close(); });
    list.addEventListener("click", e => { if (e.target.closest("a") && !e.target.closest("a[href='#']")) close(); else e.preventDefault(); });
    input.addEventListener("input", render);
    render();
    input.focus();
}


// ==========================================
// HOME PAGE: "DID YOU KNOW?"
// ==========================================

const FACTS = [
    "He retired from Portugal in November 2026 after 234 caps and 146 goals.",
    "Ronaldo has won the Champions League with both Manchester United and Real Madrid.",
    "He has won league titles in England, Spain, Italy and Saudi Arabia.",
    "He started his professional career at Sporting CP in 2002.",
    "He scored 450 goals in 438 appearances for Real Madrid.",
    "Portugal won the European Championship in 2016 with Ronaldo as captain.",
    "Ronaldo has won the Ballon d'Or five times.",
    "He has won the UEFA Nations League twice with Portugal, in 2019 and 2025.",
    "He has been the Champions League top scorer seven times.",
    "He won the European Golden Shoe four times.",
    "He has played for fiveclubs: Sporting, Manchester United, Real Madrid, Juventus, Manchester United again and Al-Nassr.",
    "In 2026 he became the first man to score at six different World Cups.",
    "He is Portugal's all-time top scorer at the World Cup, with 11 goals.",
    "He retired from Portugal in November 2026 with a record 146 goals in 234 appearances.",
    "He grew up in a modest family in Funchal, Madeira, and left home at 12 to join Sporting's academy.",
    "As of December 2026 he has 988 career goals and is chasing 1,000.",
];

const factText = document.getElementById("fact-text");
if (factText) {
    let last = -1;
    const nextFact = () => {
        let i;
        do { i = Math.floor(Math.random() * FACTS.length); } while (i === last);
        last = i;
        factText.textContent = FACTS[i];
    };
    nextFact();
    document.getElementById("fact-next").addEventListener("click", nextFact);
}


// ==========================================
// STATISTICS PAGE: COMPARE TWO CLUBS
// ==========================================

(function compareClubs() {
    const a = document.getElementById("cmp-a"), b = document.getElementById("cmp-b"), out = document.getElementById("cmp-out");
    if (!a || !b || !out) return;

    const keys = Object.keys(CLUBS);
    const optionsHtml = keys.map(k => `<option value="${k}">${CLUBS[k].name} (${CLUBS[k].years})</option>`).join("");
    a.innerHTML = optionsHtml; b.innerHTML = optionsHtml;
    a.value = "manchester1"; b.value = "madrid";

    function render() {
        const x = CLUBS[a.value], y = CLUBS[b.value];
        const rows = [
            ["APPEARANCES", x.apps, y.apps, v => v],
            ["GOALS", x.goals, y.goals, v => v],
            ["GOALS PER GAME", x.goals / x.apps, y.goals / y.apps, v => v.toFixed(2)]
        ];
        out.innerHTML = `
            <div class="cmp-head"><strong>${x.name}</strong><span>${x.years}</span><strong>${y.name}</strong><span>${y.years}</span></div>` +
            rows.map(([label, p, q, f]) => {
                const max = Math.max(p, q) || 1;
                return `<div class="cmp-row">
                    <span class="cmp-val ${p >= q ? "win" : ""}">${f(p)}</span>
                    <div class="cmp-mid">
                        <small>${label}</small>
                        <div class="cmp-bars"><div class="cmp-l"><i style="width:${(p / max * 100).toFixed(1)}%"></i></div><div class="cmp-r"><i style="width:${(q / max * 100).toFixed(1)}%"></i></div></div>
                    </div>
                    <span class="cmp-val ${q >= p ? "win" : ""}">${f(q)}</span>
                </div>`;
            }).join("");
    }
    a.addEventListener("change", render);
    b.addEventListener("change", render);
    render();
})();


// ==========================================
// MOMENTS PAGE: PHOTO GALLERY
// ==========================================

document.querySelectorAll(".photo").forEach(p =>
    p.addEventListener("click", () => openLightbox(p.dataset.src, "", p.dataset.alt, true)));

    const LAST_UPDATED = "8 December 2026";

(function addUpdateNote() {
    const note = document.createElement("p");
    note.className = "site-note";
    note.textContent = "Stats last updated " + LAST_UPDATED + ". This site does not update live, so numbers are changed by hand.";
    document.body.appendChild(note);
})();