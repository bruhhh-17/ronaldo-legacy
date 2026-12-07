// ==========================================
// TROPHY CABINET
// ==========================================
(() => {
    const TROPHIES = [
        { name: "Ballon d'Or", cat: "individual", icon: "🥇", count: 5, years: ["2008", "2013", "2014", "2016", "2017"],
          note: "The award for the best player in the world, won with Manchester United and Real Madrid." },
        { name: "European Golden Shoe", cat: "individual", icon: "👟", count: 4, years: ["2007–08", "2010–11", "2013–14", "2014–15"],
          note: "Given to the top scorer in European league football." },
        { name: "UEFA Champions League", cat: "club", icon: "🏆", count: 5, years: ["2007–08 (Man United)", "2013–14", "2015–16", "2016–17", "2017–18 (Real Madrid)"],
          note: "One with Manchester United and four with Real Madrid, including three in a row from 2016 to 2018." },
        { name: "Premier League", cat: "club", icon: "🏆", count: 3, years: ["2006–07", "2007–08", "2008–09"],
          note: "Three league titles in a row with Manchester United." },
        { name: "La Liga", cat: "club", icon: "🏆", count: 2, years: ["2011–12", "2016–17"],
          note: "Two Spanish league titles with Real Madrid." },
        { name: "Serie A", cat: "club", icon: "🏆", count: 2, years: ["2018–19", "2019–20"],
          note: "Two Italian league titles with Juventus." },
        { name: "Copa del Rey", cat: "club", icon: "🏆", count: 2, years: ["2010–11", "2013–14"],
          note: "Spanish cup wins with Real Madrid." },
        { name: "FIFA Club World Cup", cat: "club", icon: "🌍", count: 4, years: ["2008 (Man United)", "2014", "2016", "2017 (Real Madrid)"],
          note: "One with Manchester United and three with Real Madrid." },
        { name: "Saudi Pro League", cat: "club", icon: "🏆", count: 1, years: ["2025–26"],
          note: "A league title with Al-Nassr." },
        { name: "UEFA European Championship", cat: "country", icon: "🇵🇹", count: 1, years: ["2016"],
          note: "Portugal's first major international trophy, won with Ronaldo as captain." },
        { name: "UEFA Nations League", cat: "country", icon: "🇵🇹", count: 2, years: ["2019", "2025"],
          note: "Portugal won the competition in its first season and again in 2025." }
    ];

    const shelf = document.getElementById("shelf");
    const detail = document.getElementById("trophy-detail");
    const filters = document.querySelectorAll("#trophy-filters .filter-btn");
    if (!shelf || !detail) return;

    shelf.innerHTML = TROPHIES.map((t, i) => `
        <button class="trophy" data-i="${i}" data-cat="${t.cat}" aria-label="${t.name}, ${t.count} won">
            <span class="trophy-icon">${t.icon}</span>
            <strong>${t.count}×</strong>
            <span class="trophy-name">${t.name}</span>
        </button>`).join("");

    const buttons = [...shelf.querySelectorAll(".trophy")];

    function select(i) {
        const t = TROPHIES[i];
        buttons.forEach(b => b.classList.toggle("selected", +b.dataset.i === i));
        detail.innerHTML = `
            <p class="section-label">${t.cat === "country" ? "PORTUGAL" : t.cat.toUpperCase()}</p>
            <h2>${t.icon} ${t.name}</h2>
            <p class="trophy-note">${t.note}</p>
            <div class="year-chips">${t.years.map(y => `<span>${y}</span>`).join("")}</div>`;
    }

    buttons.forEach(b => b.addEventListener("click", () => select(+b.dataset.i)));

    filters.forEach(f => f.addEventListener("click", () => {
        filters.forEach(x => x.classList.remove("active"));
        f.classList.add("active");
        buttons.forEach(b => { b.hidden = !(f.dataset.cat === "all" || b.dataset.cat === f.dataset.cat); });
        const first = buttons.find(b => !b.hidden);
        if (first) select(+first.dataset.i);
    }));

    select(0);
})();
