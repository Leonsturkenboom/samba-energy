/* ========================================
   Microgrid-film Oedipus (optie B), in de beeldtaal van de landingspagina.
   Verhaal: van het net naar eigen zon (autonomie).
   <div class="mgp" data-from="wie" data-to="probleem"></div>
   Speelt af zodra het paneel in beeld komt: eerst stand "from", dan
   overgang naar stand "to". Buiten beeld staat de animatie stil.
   Standen: leeg, wie, probleem, meten, sturing, s-hlt, s-chiller, s-comp,
            s-trucks, s-cold, limiet, autonoom
   Alleen getallen die Leon noemt plus het vermogen per apparaat.
   ======================================== */
(function () {
    var ASSETS = [
        /* id, x, y, naam, vermogen, regel */
        ['hlt', 860, 130, 'BOILERVATEN', '2 × 14 kW + 14 kW', 'Slim plannen, vooral in het weekend'],
        ['chiller', 1010, 250, 'PROCESKOELING', '62 kW', 'Delta T 1 of 2 graden'],
        ['comp', 1040, 395, 'COMPRESSOR', '5–9 kW', 'Alleen op zon'],
        ['trucks', 945, 520, 'HEFTRUCKLADERS', '25 kW', 'Goedkoopste interval aan'],
        ['cold', 770, 560, 'KOELCELLEN', '3–4 kW', 'Duurste interval uit']
    ];
    var HUB = { x: 520, y: 320 };

    function assetPath(a) {
        var sx = HUB.x + 52, sy = HUB.y;
        var mx = (sx + a[1]) / 2;
        return 'M' + sx + ',' + sy + ' C' + mx + ',' + sy + ' ' + mx + ',' + a[2] + ' ' + (a[1] - 24) + ',' + a[2];
    }

    function flow(cls, d) {
        return '<g class="mgp-flow ' + cls + '"><path class="mgp-base" d="' + d + '"/><path class="mgp-dash" d="' + d + '"/></g>';
    }

    function svg() {
        var mesh = [
            'M120,310 L600,70', 'M600,70 L860,130', 'M860,130 L1010,250', 'M1010,250 L1040,395', 'M1040,395 L945,520',
            'M945,520 L770,560', 'M770,560 L300,520', 'M300,520 L120,310', 'M600,70 L1010,250', 'M300,520 L520,320'
        ].map(function (d) { return '<path d="' + d + '"/>'; }).join('');
        var stars = [[200, 120], [360, 90], [760, 60], [1120, 120], [1150, 470], [640, 600], [180, 450], [420, 560], [980, 60], [700, 200]]
            .map(function (p, i) { return '<circle class="mgp-star" cx="' + p[0] + '" cy="' + p[1] + '" r="2" style="animation-delay:-' + (i * 0.37) + 's"/>'; }).join('');
        var assetFlows = ASSETS.map(function (a) { return flow('mgp-f-asset mgp-f-' + a[0], assetPath(a)); }).join('');
        var assetNodes = ASSETS.map(function (a) {
            var lx = a[1] + 30, anchor = 'start';
            if (a[1] > 1000) { lx = a[1] + 30; }
            return '<g class="mgp-asset mgp-a-' + a[0] + '">' +
                '<circle class="mgp-glow" cx="' + a[1] + '" cy="' + a[2] + '" r="34"/>' +
                '<circle class="mgp-node" cx="' + a[1] + '" cy="' + a[2] + '" r="16"/>' +
                '<text class="mgp-name" x="' + lx + '" y="' + (a[2] - 4) + '" text-anchor="' + anchor + '">' + a[3] + '</text>' +
                '<text class="mgp-kw" x="' + lx + '" y="' + (a[2] + 14) + '" text-anchor="' + anchor + '">' + a[4] + '</text>' +
                '<text class="mgp-rule" x="' + lx + '" y="' + (a[2] + 32) + '" text-anchor="' + anchor + '">' + a[5] + '</text>' +
                '</g>';
        }).join('');
        return '' +
            '<svg class="mgp-svg" viewBox="0 0 1240 620" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animatie van het microgrid van Oedipus: stroom van het net en van de zon naar de apparaten">' +
            '<rect width="1240" height="620" fill="#212121"/>' +
            '<g class="mgp-slashes" stroke="rgba(255,255,255,0.04)" stroke-width="2"><path d="M80 600 L120 500M260 40 L230 110M1180 600 L1210 520M700 610 L730 540M1110 40 L1090 100"/></g>' +
            '<g class="mgp-mesh">' + mesh + '</g>' + stars +
            flow('mgp-f-grid', 'M134,310 C 300,310 360,320 468,320') +
            flow('mgp-f-sun', 'M600,98 C 600,200 548,230 532,270') +
            flow('mgp-f-export', 'M586,92 C 420,110 200,200 132,292') +
            flow('mgp-f-batt', 'M480,356 C 420,440 360,500 322,512') +
            assetFlows +
            /* net */
            '<g class="mgp-grid"><circle class="mgp-glow" cx="110" cy="310" r="40"/><circle class="mgp-node" cx="110" cy="310" r="20"/>' +
            '<text class="mgp-name" x="110" y="356" text-anchor="middle">NET</text><text class="mgp-kw mgp-conn" x="110" y="374" text-anchor="middle">3 × 210 A</text></g>' +
            /* zon */
            '<g class="mgp-sun"><circle class="mgp-glow" cx="600" cy="70" r="46"/><circle class="mgp-node" cx="600" cy="70" r="24"/>' +
            '<text class="mgp-name" x="640" y="66">ZON</text><text class="mgp-kw" x="640" y="84">50 kWp</text></g>' +
            /* batterij (advies) */
            '<g class="mgp-batt"><circle class="mgp-node" cx="300" cy="520" r="20"/><path d="M304 506 L292 524 H302 L296 536 L310 516 H300 Z" fill="#22C55E"/>' +
            '<text class="mgp-name" x="300" y="562" text-anchor="middle">BATTERIJ</text><text class="mgp-kw" x="300" y="580" text-anchor="middle">advies: later</text></g>' +
            assetNodes +
            /* Oedipus + SAMBA */
            '<g class="mgp-hub"><circle class="mgp-peak" cx="520" cy="320" r="64"/>' +
            '<circle class="mgp-samba-ring" cx="520" cy="320" r="62"/>' +
            '<circle class="mgp-glow mgp-hub-glow" cx="520" cy="320" r="70"/><circle class="mgp-hub-core" cx="520" cy="320" r="50"/>' +
            '<text class="mgp-beer" x="520" y="337" text-anchor="middle">🍺</text>' +
            '<text class="mgp-name mgp-hub-name" x="520" y="398" text-anchor="middle">OEDIPUS</text>' +
            '<g class="mgp-samba"><circle cx="566" cy="276" r="19" fill="#FBFBFB"/><image href="/images/cases/samba-logo.png" x="552" y="262" width="28" height="28"/>' +
            '<text class="mgp-name" x="592" y="268">SAMBA</text></g></g>' +
            /* verhaal-labels per stand */
            '<g class="mgp-say mgp-say-probleem"><rect x="372" y="200" width="296" height="34" rx="17" fill="#EF4444"/><text x="520" y="222" text-anchor="middle">SPITS AAN HET EIND VAN DE DAG</text></g>' +
            '<g class="mgp-say mgp-say-export"><text class="mgp-hint" x="300" y="168" text-anchor="middle">zonnestroom het net op</text></g>' +
            '<g class="mgp-say mgp-say-meten"><rect x="380" y="430" width="280" height="34" rx="17" fill="#085E34"/><text x="520" y="452" text-anchor="middle">FLEXIBEL VERMOGEN 45 TOT 71 KW</text></g>' +
            '<g class="mgp-say mgp-say-limiet"><rect x="356" y="430" width="328" height="34" rx="17" fill="#EEFF41"/><text class="mgp-dark" x="520" y="452" text-anchor="middle">GRID LIMITER: EERST UIT WAT KAN WACHTEN</text></g>' +
            '<g class="mgp-say mgp-say-autonoom"><rect x="380" y="430" width="280" height="34" rx="17" fill="#EEFF41"/><text class="mgp-dark" x="520" y="452" text-anchor="middle">MEER EIGEN ZON, MINDER NET</text></g>' +
            '</svg>';
    }

    function play(el) {
        var from = el.getAttribute('data-from') || 'leeg';
        var to = el.getAttribute('data-to') || from;
        el.setAttribute('data-state', from);
        clearTimeout(el._t);
        el._t = setTimeout(function () { el.setAttribute('data-state', to); }, 900);
    }

    window.SambaMicrogrid = {
        init: function () {
            var panels = document.querySelectorAll('.mgp');
            panels.forEach(function (el) {
                el.innerHTML = svg();
                el.setAttribute('data-state', el.getAttribute('data-from') || 'leeg');
                el.classList.add('is-off');
            });
            if (!('IntersectionObserver' in window)) {
                panels.forEach(function (el) { el.classList.remove('is-off'); el.setAttribute('data-state', el.getAttribute('data-to')); });
                return;
            }
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    var el = e.target;
                    if (e.isIntersecting) {
                        el.classList.remove('is-off');
                        if (!el._played) { el._played = true; play(el); }
                    } else {
                        el.classList.add('is-off');
                        if (e.boundingClientRect.top > 0) { el._played = false; el.setAttribute('data-state', el.getAttribute('data-from') || 'leeg'); }
                    }
                });
            }, { threshold: 0.45 });
            panels.forEach(function (el) { io.observe(el); });
        }
    };
})();
