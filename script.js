function showClub(club) {

    const details = document.getElementById("club-details");


    // ==========================================
    // SPORTING CP
    // ==========================================

    if (club === "sporting") {

        details.innerHTML = `
            <h2>Sporting CP</h2>
            <p class="club-years">2002–2003</p>

            <div class="stats-grid">

                <div>
                    <strong>33</strong>
                    <span>Appearances</span>
                </div>

                <div>
                    <strong>5</strong>
                    <span>Goals</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Assists</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Minutes</span>
                </div>

            </div>


            <div class="club-section">

                <h3>🏆 TROPHIES</h3>

                <ul>
                    <li>1× Portuguese Super Cup</li>
                </ul>

            </div>


            <div class="club-section">

                <h3>💰 TRANSFER</h3>

                <p>
                    Ronaldo left Sporting CP in 2003 and joined
                    Manchester United.
                </p>

                <p>
                    <strong>Reported transfer fee:</strong>
                    £12.24 million
                </p>

            </div>


            <div class="club-section">

                <h3>📖 WHY HE JOINED</h3>

                <p>
                    Ronaldo developed through Sporting CP's youth
                    academy before making his senior-team debut.
                </p>

            </div>


            <div class="club-section">

                <h3>🚪 WHY HE LEFT</h3>

                <p>
                    After impressing against Manchester United,
                    Ronaldo earned a move to the English club in 2003.
                </p>

            </div>
        `;
    }


    // ==========================================
    // MANCHESTER UNITED — FIRST SPELL
    // ==========================================

    if (club === "manchester1") {

        details.innerHTML = `
            <h2>Manchester United</h2>
            <p class="club-years">2003–2009</p>

            <div class="stats-grid">

                <div>
                    <strong>292</strong>
                    <span>Appearances</span>
                </div>

                <div>
                    <strong>118</strong>
                    <span>Goals</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Assists</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Minutes</span>
                </div>

            </div>


            <div class="club-section">

                <h3>🏆 TROPHIES</h3>

                <ul>
                    <li>3× Premier League</li>
                    <li>1× FA Cup</li>
                    <li>2× League Cup</li>
                    <li>1× UEFA Champions League</li>
                    <li>1× FIFA Club World Cup</li>
                    <li>2× Community Shield</li>
                </ul>

            </div>


            <div class="club-section">

                <h3>💰 TRANSFER</h3>

                <p>
                    Ronaldo joined Manchester United from
                    Sporting CP in 2003.
                </p>

                <p>
                    <strong>Reported transfer fee:</strong>
                    £12.24 million
                </p>

            </div>


            <div class="club-section">

                <h3>📖 WHY HE JOINED</h3>

                <p>
                    Manchester United manager Sir Alex Ferguson
                    was impressed by Ronaldo's performance against
                    United and wanted to bring the young Portuguese
                    winger to Old Trafford.
                </p>

            </div>


            <div class="club-section">

                <h3>🚪 WHY HE LEFT</h3>

                <p>
                    After becoming one of the world's best players,
                    Ronaldo moved to Real Madrid in 2009 for a new
                    chapter in his career.
                </p>

            </div>
        `;
    }


    // ==========================================
    // REAL MADRID
    // ==========================================

    if (club === "madrid") {

        details.innerHTML = `
            <h2>Real Madrid</h2>
            <p class="club-years">2009–2018</p>

            <div class="stats-grid">

                <div>
                    <strong>438</strong>
                    <span>Appearances</span>
                </div>

                <div>
                    <strong>451</strong>
                    <span>Goals</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Assists</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Minutes</span>
                </div>

            </div>


            <div class="club-section">

                <h3>🏆 TROPHIES</h3>

                <ul>
                    <li>4× UEFA Champions League</li>
                    <li>2× La Liga</li>
                    <li>2× Copa del Rey</li>
                    <li>2× Spanish Super Cup</li>
                    <li>3× UEFA Super Cup</li>
                    <li>3× FIFA Club World Cup</li>
                </ul>

            </div>


            <div class="club-section">

                <h3>💰 TRANSFER</h3>

                <p>
                    Ronaldo joined Real Madrid from
                    Manchester United in 2009.
                </p>

                <p>
                    <strong>Reported transfer fee:</strong>
                    £80 million
                </p>

            </div>


            <div class="club-section">

                <h3>📖 WHY HE JOINED</h3>

                <p>
                    Real Madrid gave Ronaldo the opportunity to
                    play for one of the biggest clubs in football
                    and compete for major trophies.
                </p>

            </div>


            <div class="club-section">

                <h3>🚪 WHY HE LEFT</h3>

                <p>
                    After nine seasons in Madrid, Ronaldo left
                    Real Madrid in 2018 and moved to Juventus
                    for a new challenge in Italian football.
                </p>

            </div>
        `;
    }


    // ==========================================
    // JUVENTUS
    // ==========================================

    if (club === "juventus") {

        details.innerHTML = `
            <h2>Juventus</h2>
            <p class="club-years">2018–2021</p>

            <div class="stats-grid">

                <div>
                    <strong>134</strong>
                    <span>Appearances</span>
                </div>

                <div>
                    <strong>101</strong>
                    <span>Goals</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Assists</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Minutes</span>
                </div>

            </div>


            <div class="club-section">

                <h3>🏆 TROPHIES</h3>

                <ul>
                    <li>2× Serie A</li>
                    <li>1× Coppa Italia</li>
                    <li>2× Italian Super Cup</li>
                </ul>

            </div>


            <div class="club-section">

                <h3>💰 TRANSFER</h3>

                <p>
                    Ronaldo joined Juventus in 2018 after leaving
                    Real Madrid.
                </p>

                <p>
                    <strong>Reported transfer fee:</strong>
                    €100 million
                </p>

            </div>


            <div class="club-section">

                <h3>📖 WHY HE JOINED</h3>

                <p>
                    Ronaldo wanted a new challenge and the chance
                    to compete for major trophies in Italian football.
                </p>

            </div>


            <div class="club-section">

                <h3>🚪 WHY HE LEFT</h3>

                <p>
                    After three seasons in Turin, Ronaldo returned
                    to Manchester United in 2021.
                </p>

            </div>
        `;
    }


    // ==========================================
    // MANCHESTER UNITED — SECOND SPELL
    // ==========================================

    if (club === "manchester2") {

        details.innerHTML = `
            <h2>Manchester United</h2>
            <p class="club-years">2021–2022</p>

            <div class="stats-grid">

                <div>
                    <strong>54</strong>
                    <span>Appearances</span>
                </div>

                <div>
                    <strong>27</strong>
                    <span>Goals</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Assists</span>
                </div>

                <div>
                    <strong>—</strong>
                    <span>Minutes</span>
                </div>

            </div>


            <div class="club-section">

                <h3>🏆 TROPHIES</h3>

                <ul>
                    <li>No major team trophy</li>
                </ul>

            </div>


            <div class="club-section">

                <h3>💰 TRANSFER</h3>

                <p>
                    Ronaldo returned to Manchester United from
                    Juventus in 2021.
                </p>

                <p>
                    <strong>Reported transfer fee:</strong>
                    €15 million initial fee
                </p>

            </div>


            <div class="club-section">

                <h3>📖 WHY HE JOINED</h3>

                <p>
                    Ronaldo returned to the club where he had
                    developed into a global superstar, reuniting
                    with Manchester United and its supporters.
                </p>

            </div>


            <div class="club-section">

                <h3>🚪 WHY HE LEFT</h3>

                <p>
                    Ronaldo left Manchester United in November 2022
                    after the two sides mutually agreed to end his
                    contract.
                </p>

            </div>
        `;
    }


    // ==========================================
    // AL-NASSR
    // ==========================================

   

   if (club === "alnassr") {

    details.innerHTML = `
        <h2>Al-Nassr</h2>
        <p class="club-years">2023–Present</p>

        <div class="stats-grid">

            <div>
                <strong>148</strong>
                <span>Appearances</span>
            </div>

            <div>
                <strong>129</strong>
                <span>Goals</span>
            </div>

            <div>
                <strong>—</strong>
                <span>Assists</span>
            </div>

            <div>
                <strong>—</strong>
                <span>Minutes</span>
            </div>

        </div>


        <div class="club-section">

            <h3>🏆 TROPHIES</h3>

            <ul>
                <li>1× Arab Club Champions Cup — 2023</li>
                <li>1× Roshn Saudi League — 2025–26</li>
            </ul>

        </div>


        <div class="club-section">

            <h3>💰 TRANSFER</h3>

            <p>
                Ronaldo joined Al-Nassr after leaving Manchester
                United in December 2022.
            </p>

            <p>
                <strong>Transfer fee:</strong>
                Free transfer
            </p>

        </div>


        <div class="club-section">

            <h3>📊 2025–26 SEASON</h3>

            <p>
                <strong>Saudi Pro League:</strong>
                30 appearances and 28 goals.
            </p>

            <p>
                Al-Nassr finished the season as Saudi Arabian
                champions, ending a seven-year wait for the league
                title.
            </p>

            <p>
                Ronaldo scored twice in the final match against
                Damac as Al-Nassr won 4–1 and secured the title.
            </p>

        </div>


        <div class="club-section">

            <h3>📖 WHY HE JOINED</h3>

            <p>
                Ronaldo began a new chapter of his career in Saudi
                Arabia after leaving Manchester United.
            </p>

        </div>


        <div class="club-section">

            <h3>🚪 CURRENT STATUS</h3>

            <p>
                Ronaldo remains an Al-Nassr player and the club
                enters the new season as the reigning Saudi
                Arabian champions.
            </p>

        </div>
    `;

}
setTimeout(() => {
    details.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}, 100);
}