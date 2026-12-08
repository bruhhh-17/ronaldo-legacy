// ==========================================
// GAMES PAGE
// Needs script.js loaded first (it provides CLUBS).
// ==========================================
(() => {
    const $ = (s, r = document) => r.querySelector(s);
    const shuffle = a => {
        a = [...a];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    };
    // copy / share a result
    async function shareText(text, btn) {
        const url = location.href.split("#")[0];
        try { if (navigator.share) { await navigator.share({ text, url }); return; } }
        catch (e) { if (e && e.name === "AbortError") return; }
        try {
            await navigator.clipboard.writeText(text + " " + url);
            const old = btn.textContent; btn.textContent = "COPIED!";
            setTimeout(() => { btn.textContent = old; }, 1600);
        } catch (e) { window.prompt("Copy your result:", text + " " + url); }
    }

    // best scores are remembered in this browser only
    const store = {
        get(k) { try { return +localStorage.getItem("cr7_" + k) || 0; } catch (e) { return 0; } },
        set(k, v) { try { localStorage.setItem("cr7_" + k, v); } catch (e) { /* ignore */ } }
    };

    // club key -> photo (same keys as CLUBS in script.js)
    const IMG = {
        sporting: "images/sporting.jpg",
        manchester1: "images/manchester.jpg",
        madrid: "images/madrid.jpg",
        juventus: "images/juventus.jpg",
        manchester2: "images/manchester-2021.jpg",
        alnassr: "images/alnassr.jpg"
    };

    // ---------- tabs ----------
    const tabs = [...document.querySelectorAll(".game-tab")];
    const panels = [...document.querySelectorAll(".game-panel")];

    function showTab(id) {
        if (!panels.some(p => p.id === id)) id = "penalty";
        tabs.forEach(t => {
            const on = t.dataset.tab === id;
            t.classList.toggle("active", on);
            t.setAttribute("aria-selected", on);
        });
        panels.forEach(p => { p.hidden = p.id !== id; });
    }
    tabs.forEach(t => t.addEventListener("click", () => {
        showTab(t.dataset.tab);
        try { history.replaceState(null, "", "#" + t.dataset.tab); } catch (e) { /* ignore */ }
    }));
    showTab(location.hash.slice(1));
    window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));


    // ==========================================
    // QUIZ + GUESS THE CLUB (shared engine)
    // items: { q, a, w:[wrong answers], e:explanation, img? }
    // ==========================================
    function runQuiz(box, items, bestKey, ratings) {
        let list, i, score;

        const start = () => { list = shuffle(items).slice(0, 10); i = 0; score = 0; show(); };

        function show() {
            const q = list[i];
            const opts = shuffle([q.a, ...q.w]);
            box.innerHTML = `
                <div class="quiz-bar"><div style="width:${(i / list.length) * 100}%"></div></div>
                <div class="game-hud">
                    <span>QUESTION<strong>${i + 1}/${list.length}</strong></span>
                    <span>SCORE<strong id="${bestKey}-score">${score}</strong></span>
                </div>
                ${q.img ? `<img class="guess-img" src="${q.img}" alt="Ronaldo in a mystery club photo">` : ""}
                <p class="quiz-q">${q.q}</p>
                <div class="opt-grid">${opts.map(o => `<button class="opt">${o}</button>`).join("")}</div>
                <p class="quiz-explain" hidden></p>
                <button class="game-btn quiz-next" hidden>${i === list.length - 1 ? "SEE RESULT" : "NEXT"}</button>`;

            const buttons = box.querySelectorAll(".opt");
            buttons.forEach(b => b.addEventListener("click", () => {
                const ok = b.textContent === q.a;
                if (ok) score++;
                buttons.forEach(x => {
                    x.disabled = true;
                    if (x.textContent === q.a) x.classList.add("right");
                });
                if (!ok) b.classList.add("wrong");
                $("#" + bestKey + "-score", box).textContent = score;
                const ex = $(".quiz-explain", box);
                ex.textContent = (ok ? "Correct! " : "Not quite. ") + q.e;
                ex.hidden = false;
                const n = $(".quiz-next", box);
                n.hidden = false;
                n.focus();
                n.addEventListener("click", () => { i++; i < list.length ? show() : result(); });
            }));
        }

        function result() {
            const prev = store.get(bestKey);
            if (score > prev) store.set(bestKey, score);
            const pct = score / list.length;
            const label = pct >= 0.9 ? ratings[0] : pct >= 0.7 ? ratings[1] : pct >= 0.5 ? ratings[2] : ratings[3];
            box.innerHTML = `
                <div class="quiz-bar"><div style="width:100%"></div></div>
                <p class="big-score">${score}/${list.length}</p>
                <p class="quiz-q">${label}</p>
                <p class="quiz-explain">Best score: ${Math.max(prev, score)}/${list.length}</p>
                <button class="game-btn quiz-again">PLAY AGAIN</button>
                <button class="game-btn game-btn-alt quiz-share">SHARE RESULT</button>`;
            $(".quiz-again", box).addEventListener("click", start);
            const sb = $(".quiz-share", box);
            sb.addEventListener("click", () => shareText(
                `I scored ${score}/${list.length} in the CR7 ${bestKey === "quiz" ? "quiz" : "guess-the-club game"}! Can you beat me?`, sb));
        }

        start();
    }

    const QUIZ = [
        { q: "Which club did Ronaldo start his professional career at?", a: "Sporting CP", w: ["Benfica", "Porto", "Manchester United"], e: "He made his senior debut for Sporting CP in 2002." },
        { q: "In which year did Ronaldo first join Manchester United?", a: "2003", w: ["2001", "2005", "2009"], e: "Sir Alex Ferguson signed him from Sporting CP in 2003." },
        { q: "How many Ballon d'Or awards has Ronaldo won?", a: "5", w: ["3", "4", "6"], e: "Five Ballon d'Or awards sit in his trophy cabinet." },
        { q: "How many Champions League titles has he won?", a: "5", w: ["3", "4", "6"], e: "One with Manchester United and four with Real Madrid." },
        { q: "How many goals did Ronaldo score for Real Madrid?", a: "450", w: ["350", "400", "502"], e: "He scored 451 goals in 438 appearances for Real Madrid." },
        { q: "In which year did Portugal win the European Championship?", a: "2016", w: ["2004", "2012", "2019"], e: "Portugal lifted the Euro 2016 trophy with Ronaldo as captain." },
        { q: "Which club did Ronaldo join in 2018?", a: "Juventus", w: ["Inter Milan", "AC Milan", "Paris Saint-Germain"], e: "He moved from Real Madrid to Juventus in 2018." },
        { q: "In which year did Portugal win the first UEFA Nations League?", a: "2019", w: ["2016", "2018", "2021"], e: "Portugal won the inaugural Nations League in 2019." },
        { q: "Which league did Ronaldo join in 2023?", a: "Saudi Pro League", w: ["MLS", "Serie A", "Ligue 1"], e: "He joined Al-Nassr in Saudi Arabia." },
        { q: "How many Premier League titles did he win with Manchester United?", a: "3", w: ["2", "4", "5"], e: "He won three Premier League titles at Old Trafford." },
        { q: "Which shirt number is Ronaldo famous for?", a: "7", w: ["9", "10", "11"], e: "The number 7 is closely linked to him at club and country." }
    ];

    runQuiz($("#quiz-box"), QUIZ, "quiz", [
        "LEGEND. Siuuu!", "WORLD CLASS", "FIRST-TEAM PLAYER", "BENCH WARMER. Try again!"
    ]);

    const CLUB_NAMES = ["Sporting CP", "Manchester United", "Real Madrid", "Juventus", "Al-Nassr"];
    const GUESS = [
        ["sporting", "Sporting CP"], ["manchester1", "Manchester United"], ["madrid", "Real Madrid"],
        ["juventus", "Juventus"], ["manchester2", "Manchester United"], ["alnassr", "Al-Nassr"]
    ].map(([k, name]) => ({
        q: "Which club is this?",
        a: name,
        w: shuffle(CLUB_NAMES.filter(n => n !== name)).slice(0, 3),
        e: "That's " + name + ".",
        img: IMG[k]
    }));

    runQuiz($("#guess-box"), GUESS, "guess", [
        "SCOUT OF THE YEAR", "SHARP EYE", "NOT BAD", "BACK TO THE TRAINING GROUND"
    ]);


    // ==========================================
    // MEMORY
    // ==========================================
    (function memory() {
        const grid = $("#memory-grid");
        const movesEl = $("#mem-moves"), bestEl = $("#mem-best"), msg = $("#mem-msg");
        let first, lock, moves, matched;
        const keys = Object.keys(IMG);

        const showBest = () => { const b = store.get("memory"); bestEl.textContent = b || "–"; };

        function start() {
            first = null; lock = false; moves = 0; matched = 0;
            movesEl.textContent = 0; msg.textContent = ""; showBest();
            grid.innerHTML = shuffle([...keys, ...keys]).map(k => `
                <button class="mem-card" data-k="${k}" aria-label="Hidden card">
                    <span class="mem-inner">
                        <span class="mem-front">CR7</span>
                        <span class="mem-back"><img src="${IMG[k]}" alt="Club photo" loading="lazy"></span>
                    </span>
                </button>`).join("");

            grid.querySelectorAll(".mem-card").forEach(card => card.addEventListener("click", () => {
                if (lock || card === first || card.classList.contains("matched")) return;
                card.classList.add("flipped");
                if (!first) { first = card; return; }

                moves++; movesEl.textContent = moves;
                if (first.dataset.k === card.dataset.k) {
                    first.classList.add("matched"); card.classList.add("matched");
                    first = null; matched++;
                    if (matched === keys.length) {
                        const b = store.get("memory");
                        if (!b || moves < b) store.set("memory", moves);
                        showBest();
                        msg.textContent = `YOU WON IN ${moves} MOVES!`;
                    }
                } else {
                    lock = true;
                    const a = first;
                    first = null;
                    setTimeout(() => { a.classList.remove("flipped"); card.classList.remove("flipped"); lock = false; }, 800);
                }
            }));
        }

        $("#mem-restart").addEventListener("click", start);
        start();
    })();


    // ==========================================
    // CLUB CARDS (numbers come from CLUBS in script.js)
    // ==========================================
    (function cards() {
        const box = $("#cards-grid");
        if (!box || typeof CLUBS === "undefined") return;

        box.innerHTML = Object.keys(CLUBS).map(k => {
            const c = CLUBS[k];
            return `
                <button class="flip" aria-label="Flip the ${c.name} card">
                    <span class="flip-inner">
                        <span class="flip-face flip-front">
                            <img src="${IMG[k]}" alt="" loading="lazy">
                            <span class="flip-meta"><b class="flip-name">${c.name}</b><span>${c.years}</span></span>
                        </span>
                        <span class="flip-face flip-back">
                            <small>APPEARANCES</small><strong>${c.apps}</strong>
                            <small>GOALS</small><strong>${c.goals}</strong>
                            <small>GOALS PER GAME</small><strong>${(c.goals / c.apps).toFixed(2)}</strong>
                        </span>
                    </span>
                </button>`;
        }).join("");

        box.querySelectorAll(".flip").forEach(c => c.addEventListener("click", () => c.classList.toggle("flipped")));
    })();


    // ==========================================
    // PENALTY SHOOTOUT
    // ==========================================
    (function penalty() {
        const cv = $("#pen-canvas");
        if (!cv) return;
        const ctx = cv.getContext("2d");
        const W = 800, H = 450, TOTAL = 5, DUR = 650;
        cv.width = W; cv.height = H;

        const goal = { x: 150, y: 80, w: 500, h: 220 };
        const KEEPER_Y = goal.y + goal.h - 75;
        const scoreEl = $("#pen-score"), kickEl = $("#pen-kick"), bestEl = $("#pen-best");
        const msgEl = $("#pen-msg"), restartBtn = $("#pen-restart"), shareBtn = $("#pen-share");

        const DIFF = { easy: 0.8, normal: 1, hard: 1.2 };     // keeper reach
        const LEARN = { easy: 0, normal: 0.3, hard: 0.55 };   // how much the keeper studies your habits
        let st, anim, mouse = null, hist = [0, 0, 0], diff = "normal";

        // little sound effects made in the browser (no audio files needed)
        const sfx = (() => {
            let ac = null, on = true;
            const ctx = () => {
                if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no audio */ } }
                if (ac && ac.state === "suspended") ac.resume();
                return ac;
            };
            const tone = (f1, f2, dur, type, vol, delay = 0) => {
                if (!on) return;
                const a = ctx(); if (!a) return;
                const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
                o.type = type;
                o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
                g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
                o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur);
            };
            return {
                toggle() { on = !on; return on; },
                kick() { tone(160, 50, 0.14, "sine", 0.3); },
                goal() { [523, 659, 784, 1047].forEach((f, i) => tone(f, f * 1.01, 0.22, "triangle", 0.14, i * 0.09)); },
                save() { tone(220, 90, 0.25, "square", 0.1); },
                miss() { tone(330, 120, 0.35, "sawtooth", 0.08); }
            };
        })();

        function reset() {
            st = { kick: 0, score: 0, busy: false, over: false };
            anim = null;
            hist = [0, 0, 0];
            restartBtn.hidden = true;
            shareBtn.hidden = true;
            setMsg("Take your first shot!");
            hud();
        }

        function hud() {
            scoreEl.textContent = st.score;
            kickEl.textContent = st.kick + "/" + TOTAL;
            bestEl.textContent = store.get("penalty");
        }

        function setMsg(t, cls) {
            msgEl.textContent = t;
            msgEl.className = "pen-msg" + (cls ? " " + cls : "");
        }

        function shoot(tx, ty) {
            if (st.busy || st.over) return;
            st.busy = true;
            tx = Math.max(20, Math.min(W - 20, tx));
            ty = Math.max(20, Math.min(292, ty));

            const onTarget = tx > goal.x + 8 && tx < goal.x + goal.w - 8 && ty > goal.y + 8;

            // keeper guesses left / middle / right, and learns which side you favour
            const side = tx < goal.x + goal.w / 3 ? 0 : tx > goal.x + goal.w * 2 / 3 ? 2 : 1;
            const zones = [goal.x + 100, W / 2, goal.x + goal.w - 100];
            const base = [0.38, 0.24, 0.38];
            const n = hist[0] + hist[1] + hist[2];
            const L = n >= 2 ? LEARN[diff] : 0;
            const wts = base.map((b, i) => b * (1 - L) + (hist[i] / (n || 1)) * L);
            hist[side]++;
            let r = Math.random(), zi = 0;
            while (zi < 2 && r > wts[zi]) { r -= wts[zi]; zi++; }
            const zx = zones[zi];
            const kx = zx + (Math.random() * 50 - 25);
            const ky = 150 + Math.random() * 115;

            // top corners are harder to reach
            const corner = (tx < goal.x + 90 || tx > goal.x + goal.w - 90) && ty < goal.y + 90;
            const rx = (corner ? 75 : 90) * DIFF[diff], ry = (corner ? 85 : 95) * DIFF[diff];
            const saved = onTarget && (((tx - kx) / rx) ** 2 + ((ty - ky) / ry) ** 2 < 1);

            anim = { t0: performance.now(), tx, ty, kx, ky };
            sfx.kick();
            st.kick++;
            hud();
            setMsg("");

            setTimeout(() => {
                if (onTarget && !saved) { st.score++; setMsg("GOAL! SIUUU!", "good"); sfx.goal(); }
                else if (saved) { setMsg("SAVED!", "bad"); sfx.save(); }
                else { setMsg(ty <= goal.y + 8 ? "OVER THE BAR!" : "WIDE!", "bad"); sfx.miss(); }
                hud();

                setTimeout(() => {
                    if (st.kick >= TOTAL) finish();
                    else { anim = null; st.busy = false; setMsg("Next shot..."); }
                }, 1100);
            }, DUR + 250);
        }

        function finish() {
            st.over = true;
            const prev = store.get("penalty");
            if (st.score > prev) store.set("penalty", st.score);
            hud();
            setMsg("FULL TIME: " + st.score + "/" + TOTAL, st.score >= 3 ? "good" : "bad");
            restartBtn.hidden = false;
            shareBtn.hidden = false;
            restartBtn.focus();
        }

        // ---------- input ----------
        const pos = e => {
            const r = cv.getBoundingClientRect();
            return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
        };
        cv.addEventListener("pointerdown", e => { const [x, y] = pos(e); shoot(x, y); });
        cv.addEventListener("pointermove", e => { mouse = pos(e); });
        cv.addEventListener("pointerleave", () => { mouse = null; });

        const QUICK = {
            left: [goal.x + 55, goal.y + 45],
            mid: [W / 2, goal.y + 140],
            right: [goal.x + goal.w - 55, goal.y + 45]
        };
        document.querySelectorAll("[data-shot]").forEach(b =>
            b.addEventListener("click", () => shoot(...QUICK[b.dataset.shot])));
        restartBtn.addEventListener("click", reset);
        shareBtn.addEventListener("click", () =>
            shareText(`I scored ${st.score}/${TOTAL} in the CR7 penalty shootout on ${diff} difficulty! Can you beat me?`, shareBtn));

        document.querySelectorAll(".diff").forEach(b => b.addEventListener("click", () => {
            if (st.busy) return;
            diff = b.dataset.diff;
            document.querySelectorAll(".diff").forEach(x => x.classList.toggle("active", x === b));
            if (st.kick > 0) reset();            // new difficulty = fresh shootout
        }));

        const soundBtn = $("#pen-sound");
        soundBtn.addEventListener("click", () => {
            const on = sfx.toggle();
            soundBtn.textContent = "SOUND: " + (on ? "ON" : "OFF");
            soundBtn.setAttribute("aria-pressed", on);
        });

        // ---------- drawing ----------
        function drawScene() {
            const g = ctx.createLinearGradient(0, 0, 0, H);
            g.addColorStop(0, "#0a0a0a"); g.addColorStop(0.62, "#101a12"); g.addColorStop(1, "#17341e");
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

            ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, 300); ctx.lineTo(W, 300);
            ctx.moveTo(130, 300); ctx.lineTo(40, H);
            ctx.moveTo(670, 300); ctx.lineTo(760, H);
            ctx.stroke();
            ctx.beginPath(); ctx.arc(W / 2, 395, 4, 0, 7); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill();

            // net
            ctx.strokeStyle = "rgba(255,255,255,.14)"; ctx.lineWidth = 1;
            ctx.beginPath();
            for (let x = goal.x; x <= goal.x + goal.w; x += 25) { ctx.moveTo(x, goal.y); ctx.lineTo(x, goal.y + goal.h); }
            for (let y = goal.y; y <= goal.y + goal.h; y += 22) { ctx.moveTo(goal.x, y); ctx.lineTo(goal.x + goal.w, y); }
            ctx.stroke();
        }

        function drawKeeper(x, y, rot, up) {
            ctx.save();
            ctx.translate(x, y); ctx.rotate(rot);
            ctx.fillStyle = "#f5c518"; ctx.fillRect(-16, -32, 32, 56);          // body
            ctx.fillStyle = "#1a1a1a"; ctx.fillRect(-14, 24, 12, 26); ctx.fillRect(2, 24, 12, 26); // legs
            ctx.fillStyle = "#d9a77c"; ctx.beginPath(); ctx.arc(0, -44, 11, 0, 7); ctx.fill();     // head
            ctx.strokeStyle = "#f5c518"; ctx.lineWidth = 9; ctx.lineCap = "round";
            const ay = up ? -62 : -2, ax = up ? 40 : 30;
            ctx.beginPath(); ctx.moveTo(-16, -22); ctx.lineTo(-ax, ay); ctx.moveTo(16, -22); ctx.lineTo(ax, ay); ctx.stroke();
            ctx.fillStyle = "#fff";                                                // gloves
            ctx.beginPath(); ctx.arc(-ax, ay, 8, 0, 7); ctx.arc(ax, ay, 8, 0, 7); ctx.fill();
            ctx.restore();
        }

        function drawBall(x, y, r) {
            ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
            ctx.strokeStyle = "#111"; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, 7); ctx.fill();
        }

        function frame(now) {
            if (!$("#penalty").hidden) {
                drawScene();

                let kx = W / 2 + Math.sin(now / 420) * 14, ky = KEEPER_Y, rot = 0, up = false;
                let bx = W / 2, by = 395, br = 15;

                if (anim) {
                    const p = Math.min(1, (now - anim.t0) / DUR);
                    const e = 1 - (1 - p) ** 2;
                    bx = W / 2 + (anim.tx - W / 2) * e;
                    by = 395 + (anim.ty - 395) * e - Math.sin(p * Math.PI) * 30;
                    br = 15 - 8 * e;

                    const q = Math.min(1, (now - anim.t0) / (DUR * 0.9));
                    const e2 = 1 - (1 - q) ** 3;
                    kx = W / 2 + (anim.kx - W / 2) * e2;
                    ky = KEEPER_Y + (anim.ky - KEEPER_Y) * e2;
                    rot = ((anim.kx - W / 2) / 330) * e2 * 1.1;
                    up = true;
                }

                drawKeeper(kx, ky, rot, up);

                // goal posts on top
                ctx.strokeStyle = "#fff"; ctx.lineWidth = 6; ctx.lineJoin = "round";
                ctx.beginPath();
                ctx.moveTo(goal.x, goal.y + goal.h); ctx.lineTo(goal.x, goal.y);
                ctx.lineTo(goal.x + goal.w, goal.y); ctx.lineTo(goal.x + goal.w, goal.y + goal.h);
                ctx.stroke();

                drawBall(bx, by, br);

                if (!st.busy && !st.over) {
                    if (mouse) {
                        ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.arc(mouse[0], mouse[1], 16, 0, 7);
                        ctx.moveTo(mouse[0] - 24, mouse[1]); ctx.lineTo(mouse[0] + 24, mouse[1]);
                        ctx.moveTo(mouse[0], mouse[1] - 24); ctx.lineTo(mouse[0], mouse[1] + 24);
                        ctx.stroke();
                    }
                    if (st.kick === 0) {
                        ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.font = "16px sans-serif"; ctx.textAlign = "center";
                        ctx.fillText("CLICK OR TAP WHERE YOU WANT TO SHOOT", W / 2, 345);
                    }
                }
            }
            requestAnimationFrame(frame);
        }

        reset();
        requestAnimationFrame(frame);
    })();
})();
