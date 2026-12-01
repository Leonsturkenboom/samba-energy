/* ========================================
   Het fabriekje uit de animatie "Meer autonomie" (netmast, kabel, zon,
   batterij, SAMBA), met de apparaten van Oedipus. Gebruikt door optie A
   (losse beelden in de tekst) en optie B (de slider).
   Alleen getallen die Leon noemt plus het vermogen per apparaat.

   Optie A: <div class="plant" data-state="spits"></div>, <div class="plant" data-graph="namiddag"></div>
   of een fabriekje dat om de paar seconden wisselt: <div class="plant" data-cycle="sturing limiet"></div>
   ======================================== */
(function () {
    var BUS = 430, BUS2 = 692, RISER = 260;
    var OEDIPUS = [
        { id: 'hlt', name: 'Boilervaten', kw: '2 × 14 kW + 14 kW', x: 385, y: 560, row: 1 },
        { id: 'koel', name: 'Koelcellen', kw: '3–4 kW', x: 620, y: 560, row: 1 },
        { id: 'pers', name: 'Aircompressor', kw: '5–9 kW', x: 880, y: 560, row: 1 },
        { id: 'laad', name: 'Heftruckladers', kw: '25 kW', x: 360, y: 790, row: 2 },
        { id: 'keuken', name: 'Keuken en taproom', kw: '', x: 720, y: 790, row: 2 },
        { id: 'chiller', name: 'Proceskoeling', kw: '62 kW', x: 950, y: 318, row: 0 }
    ];
    var FLEX = ['hlt', 'koel', 'pers', 'laad', 'chiller'];
    var SRC = { net: [[120, 412], [120, BUS]], zon: [[615, 334], [615, BUS]], accu: [[120, 682], [120, BUS]] };
    var ICON = {
        laad: '<rect class="fill" x="-30" y="-46" width="40" height="92" rx="8"/><rect x="-22" y="-34" width="24" height="18" rx="3"/><path d="M-8 -2 L-14 12 H-6 L-12 26"/><path d="M10 -8 C36 -8 38 16 26 28 V36"/><rect class="fill" x="19" y="36" width="14" height="10" rx="2"/>',
        koel: '<rect class="fill" x="-28" y="-46" width="56" height="92" rx="6"/><path d="M-28 -14 H28"/><path d="M-17 -36 V-24 M-17 -4 V14"/><path d="M12 14 V38 M2 20 L22 32 M2 32 L22 20"/>',
        chiller: '<rect class="fill" x="-46" y="-32" width="92" height="68" rx="6"/><path d="M-32 -18 V22 M-20 -18 V22 M-8 -18 V22"/><path d="M24 -14 V18 M10 -6 L38 10 M10 10 L38 -6"/>',
        hlt: '<path class="fill" d="M-28 -28 Q-28 -48 0 -48 Q28 -48 28 -28 V32 Q28 40 20 40 H-20 Q-28 40 -28 32 Z"/><path d="M-20 40 V48 M20 40 V48"/><path d="M0 26 C-14 18 -8 4 0 -8 C8 4 14 18 0 26 Z"/>',
        pers: '<rect class="fill" x="-46" y="-4" width="92" height="40" rx="20"/><path d="M-28 36 V46 M28 36 V46"/><rect class="fill" x="-30" y="-32" width="32" height="28" rx="4"/><circle cx="26" cy="-20" r="11"/><path d="M26 -20 L32 -26 M26 -9 V-4"/>',
        asset: '<rect class="fill" x="-40" y="-36" width="80" height="72" rx="8"/><circle cx="0" cy="0" r="15"/><path d="M0 -15 V-25 M0 15 V25 M-15 0 H-25 M15 0 H25"/>',
        keuken: '<path class="fill" d="M-40 -4 H40 V26 Q40 42 24 42 H-24 Q-40 42 -40 26 Z"/><path d="M-50 -4 H50"/><path d="M-20 -18 q7 -9 0 -18 M0 -18 q7 -9 0 -18 M20 -18 q7 -9 0 -18"/>'
    };
    var PYLON = '<path d="M-26 80 L-8 -82 H8 L26 80"/><path d="M-42 -58 H42 M-32 -26 H32"/><path d="M-42 -58 V-46 M42 -58 V-46 M-32 -26 V-14 M32 -26 V-14"/><path d="M-22 46 L17 8 M22 46 L-17 8 M-15 -6 L11 -40 M15 -6 L-11 -40"/>';
    var ACCU = '<rect class="fill" x="-38" y="-60" width="76" height="120" rx="10"/><path d="M-12 -60 V-70 H12 V-60"/><path d="M-26 -16 H26 M-26 16 H26"/>';

    ICON.asset2 = ICON.asset;
    function pts(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
    function route(src, l) {
        if (l.row === 0) return src.concat([[l.x, BUS], [l.x, l.y + 38]]);
        if (l.row === 1) return src.concat([[l.x, BUS], [l.x, l.y - 50]]);
        return src.concat([[RISER, BUS], [RISER, BUS2], [l.x, BUS2], [l.x, l.y - 50]]);
    }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
    function pill(id, x, y, text, cls) {
        return '<g class="fx-tag ' + (cls || '') + '" data-tag="' + id + '"><rect class="pill" x="' + x + '" y="' + (y - 26) + '" height="40" rx="20"/>' +
            '<text x="' + x + '" y="' + (y + 1) + '" text-anchor="middle">' + esc(text) + '</text></g>';
    }
    function lines(id, x, y, arr, cls) {
        return '<text class="fx-note ' + (cls || '') + '" data-tag="' + id + '" x="' + x + '" y="' + y + '" text-anchor="middle">' +
            arr.map(function (t, i) { return '<tspan x="' + x + '" dy="' + (i ? 24 : 0) + '">' + esc(t) + '</tspan>'; }).join('') + '</text>';
    }

    /* ---------- Het fabriekje ---------- */
    function panelPolys(lift) {
        var out = [];
        for (var k = 0; k < 3; k++) for (var j = 0; j < (k === 2 ? 2 : 4); j++) {
            var x0 = 230 + 260 * k, xa = x0 + 12 + 61 * j, xb = xa + 54;
            var ya = 300 + (xa - x0) * 70 / 260 - lift, yb = 300 + (xb - x0) * 70 / 260 - lift;
            out.push([xa, ya - 3, xb, yb - 3, xb, yb - 21, xa, ya - 21].map(function (v) { return v.toFixed(1); }).join(' '));
        }
        return out;
    }

    function plantSVG(LOADS, vb) {
        var s = '<svg class="fx" viewBox="' + (vb || '0 0 1080 1080') + '" aria-hidden="true">';
        s += '<path class="fx-hall" d="M230 370 L230 300 L490 370 L490 300 L750 370 L750 300 L1010 370 L1010 930 L230 930 Z"/>';
        s += '<g class="fx-panels">' + panelPolys(0).map(function (p) { return '<polygon class="panel" points="' + p + '"/>'; }).join('') + '</g>';
        s += '<g class="fx-xpanels">' + panelPolys(26).map(function (p) { return '<polygon class="panel" points="' + p + '"/>'; }).join('') + '</g>';
        /* kabels: twee kleine aansluitingen, of een grote; een spookkabel voor "groter?" */
        s += '<path class="fx-cable-ghost" d="M120 412 L120 430 L232 430"/>';
        s += '<path class="fx-cable-hot" d="M120 412 L120 430 L232 430"/>';
        s += '<g class="fx-cable2"><path class="cable" d="M110 412 L110 420 L232 420"/><path class="cable" d="M130 412 L130 440 L232 440"/></g>';
        s += '<path class="fx-cable cable" d="M120 412 L120 430 L232 430"/>';
        var top = Math.max.apply(null, LOADS.filter(function (l) { return l.row < 2; }).map(function (l) { return l.x; }).concat([620]));
        var low = LOADS.filter(function (l) { return l.row === 2; }).map(function (l) { return l.x; });
        var w = ['M232 ' + BUS + ' L' + top + ' ' + BUS];
        if (low.length) w.push('M' + RISER + ' ' + BUS + ' L' + RISER + ' ' + BUS2 + ' L' + Math.max.apply(null, low) + ' ' + BUS2);
        LOADS.forEach(function (l) {
            if (l.row === 0) w.push('M' + l.x + ' ' + BUS + ' L' + l.x + ' ' + (l.y + 38));
            else w.push('M' + l.x + ' ' + (l.row === 1 ? BUS : BUS2) + ' L' + l.x + ' ' + (l.y - 50));
        });
        s += '<path class="fx-wires wire" d="' + w.join(' ') + '"/>';
        s += '<path class="fx-wz wire" d="' + pts(SRC.zon) + '"/><path class="fx-wa wire" d="' + pts(SRC.accu) + '"/>';
        ['net', 'zon', 'accu'].forEach(function (f) {
            s += '<g class="flow f-' + f + '" data-flow="' + f + '">';
            LOADS.forEach(function (l) { s += '<path data-l="' + l.id + '" d="' + pts(route(SRC[f], l)) + '"/>'; });
            s += '</g>';
        });
        s += '<g class="flow f-zon" data-flow="exp"><path d="' + pts(SRC.zon.concat([[120, BUS], [120, 412], [120, 320]])) + '"/></g>';
        LOADS.forEach(function (l) {
            s += '<g class="fx-dev" data-id="' + l.id + '" transform="translate(' + l.x + ' ' + l.y + ')"><g class="ico">' + ICON[l.id] + '</g></g>';
            var ny = l.row === 0 ? l.y - 72 : l.y + 72, ky = l.row === 0 ? l.y - 46 : l.y + 96;
            s += '<text class="fx-name" data-id="' + l.id + '" x="' + l.x + '" y="' + ny + '" text-anchor="middle">' + esc(l.name) + '</text>';
            if (l.kw) s += '<text class="fx-kw" data-id="' + l.id + '" x="' + l.x + '" y="' + ky + '" text-anchor="middle">' + esc(l.kw) + '</text>';
            s += pill('wacht-' + l.id, l.x, l.y - (l.row === 0 ? 56 : 66), 'WACHT', 'pill-wait');
        });
        s += '<g class="fx-mast" transform="translate(120 330)"><g class="ico">' + PYLON + '</g></g>';
        s += '<g class="fx-batt" transform="translate(120 740)"><g class="ico">' + ACCU + '</g></g>';
        s += '<g class="fx-chip"><circle cx="270" cy="396" r="21"/><image href="/images/cases/samba-logo.png" x="253" y="379" width="34" height="34"/><text x="302" y="404">SAMBA.Energy</text></g>';
        s += '<text class="fx-beer" x="620" y="735" text-anchor="middle">🍺</text>';
        s += '<text class="fx-note" data-tag="wie" x="620" y="812" text-anchor="middle">Brouwerij · restaurant · bar · winkel · evenementen</text>';
        s += lines('conn2', 120, 190, ['Twee aansluitingen', '3 × 80 A'], 'note-net');
        s += lines('conn1', 120, 190, ['Eén aansluiting', '3 × 210 A'], 'note-net');
        s += '<text class="fx-note note-sun" data-tag="kwp" x="615" y="262" text-anchor="middle">50 kWp</text>';
        s += '<text class="fx-note note-sun" data-tag="xkwp" x="615" y="232" text-anchor="middle">+ 27 tot 74 kWp</text>';
        s += '<text class="fx-q" data-tag="q-cable" x="176" y="488" text-anchor="middle">?</text>';
        s += '<text class="fx-q" data-tag="q-batt" x="196" y="700" text-anchor="middle">?</text>';
        s += '<text class="fx-q" data-tag="q-panels" x="700" y="246" text-anchor="middle">?</text>';
        s += lines('batt-adv', 120, 838, ['Batterij?', 'back-up en', 'kostenoptimalisatie']);
        s += lines('batt-later', 120, 838, ['Batterij', 'later eenvoudig', 'toe te voegen']);
        s += pill('spits', 620, 160, 'SPITS AAN HET EIND VAN DE DAG');
        s += pill('krap', 620, 160, 'AANSLUITING TE KRAP', 'pill-red');
        s += '<text class="fx-q q-big" data-tag="q-devs" x="620" y="700" text-anchor="middle">?</text>';
        s += pill('inkaart', 620, 160, 'APPARATEN EN VERMOGEN IN KAART');
        s += pill('flex', 620, 160, 'FLEXIBEL VERMOGEN 45 TOT 71 KW');
        s += pill('limiter', 620, 160, 'GRID LIMITER BEWAAKT DE AANSLUITING');
        s += pill('sturing', 620, 160, 'SAMBA STUURT OP ZON EN PRIJS');
        /* onderin: balk uit het net / eigen opwek */
        s += '<g class="fx-meter"><text class="m-net" x="64" y="1010">UIT HET NET</text><rect class="m-own" x="262" y="990" width="556" height="26" rx="13"/>' +
            '<rect class="m-fill" x="262" y="990" width="556" height="26" rx="13"/><text class="m-sun" x="1016" y="1010" text-anchor="end">EIGEN OPWEK</text></g>';
        /* onderin: de aansluiting met de grens (grid limiter) */
        s += '<g class="fx-gauge"><text class="m-net" x="64" y="1010">AANSLUITING</text><rect class="g-bg" x="262" y="990" width="680" height="26" rx="13"/>' +
            '<rect class="g-fill" x="262" y="990" width="680" height="26" rx="13"/><path class="g-limit" d="M908 972 V1034"/><text class="g-lbl" x="908" y="962" text-anchor="middle">GRENS</text></g>';
        s += charts();
        s += '</svg>';
        return s;
    }

    /* ---------- Grafiekjes onderin, per regel (zonder getallen) ---------- */
    function curve(p) {
        var d = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1);
        for (var i = 0; i < p.length - 1; i++) {
            var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
            d += ' C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(function (n) { return n.toFixed(1); }).join(' ');
        }
        return d;
    }
    var CX0 = 64, CX1 = 1016, CT = 968, CB = 1042;
    function cx(h) { return CX0 + h * (CX1 - CX0) / 24; }
    function cy(v) { return CB - v * (CB - CT); }
    var PRICE = [0.42, 0.38, 0.36, 0.36, 0.4, 0.55, 0.8, 0.95, 0.85, 0.6, 0.4, 0.25, 0.15, 0.12, 0.2, 0.35, 0.6, 0.9, 1.0, 0.85, 0.65, 0.55, 0.48, 0.44, 0.42];
    var SUN = PRICE.map(function (_, h) { var v = Math.sin((h - 6) / 13 * Math.PI); return h >= 6 && h <= 19 ? Math.max(0, v) : 0; });
    function dayWords() {
        return [['nacht', 2.5], ['ochtend', 8.5], ['middag', 13.5], ['avond', 19.5]].map(function (w) {
            return '<text class="c-word" x="' + cx(w[1]) + '" y="1072" text-anchor="middle">' + w[0] + '</text>';
        }).join('');
    }
    function block(h0, h1, cls, label) {
        return '<rect class="' + cls + '" x="' + cx(h0) + '" y="' + CT + '" width="' + (cx(h1) - cx(h0)) + '" height="' + (CB - CT) + '" rx="6"/>' +
            (label ? '<text class="c-blk" x="' + ((cx(h0) + cx(h1)) / 2) + '" y="' + (CT + 26) + '" text-anchor="middle">' + label + '</text>' : '');
    }
    function charts() {
        var price = curve(PRICE.map(function (v, h) { return [cx(h), cy(v)]; }));
        var sunA = curve(SUN.map(function (v, h) { return [cx(h), cy(v * 0.95)]; })) + ' L' + cx(24) + ' ' + CB + ' L' + cx(0) + ' ' + CB + ' Z';
        var s = '';
        /* dynamische prijs + schuifbaar verbruik */
        s += '<g class="fx-chart" data-chart="dyn"><text class="c-ttl" x="64" y="948">DYNAMISCHE STROOMPRIJS OVER EEN DAG</text>' +
            block(10, 15, 'c-on', 'HIER BROUWEN') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        /* boilervaten: een week, vooral in het weekend */
        var days = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], sun = [0.55, 0.7, 0.45, 0.6, 0.75, 0.9, 0.85], on = [0, 0.3, 0, 0, 0.35, 0.85, 0.8];
        var cw = (CX1 - CX0) / 7, wk = '<g class="fx-chart" data-chart="week"><text class="c-ttl" x="64" y="948">EEN WEEK: OPWARMEN OP ZONNESTROOM, VOORAL IN HET WEEKEND</text>';
        days.forEach(function (d, i) {
            var x = CX0 + i * cw + 10, w = cw - 20;
            wk += '<rect class="c-sun" x="' + x + '" y="' + cy(sun[i]) + '" width="' + w + '" height="' + (CB - cy(sun[i])) + '" rx="6"/>';
            if (on[i]) wk += '<rect class="c-on" x="' + (x + 18) + '" y="' + cy(on[i]) + '" width="' + (w - 36) + '" height="' + (CB - cy(on[i])) + '" rx="5"/>';
            wk += '<text class="c-word" x="' + (x + w / 2) + '" y="1072" text-anchor="middle">' + d + '</text>';
        });
        s += wk + '</g>';
        /* chiller: doeltemperatuur mag 1 of 2 graden schuiven */
        var temp = curve([0, 3, 6, 9, 12, 15, 18, 21, 24].map(function (h, i) { return [cx(h), [1000, 1012, 1018, 990, 984, 990, 1018, 1010, 1000][i]]; }));
        s += '<g class="fx-chart" data-chart="temp"><text class="c-ttl" x="64" y="948">DOELTEMPERATUUR MAG 1 OF 2 GRADEN SCHUIVEN</text>' +
            '<rect class="c-band" x="' + CX0 + '" y="978" width="' + (CX1 - CX0) + '" height="44" rx="8"/><path class="c-target" d="M' + CX0 + ' 1000 H' + CX1 + '"/>' +
            '<text class="c-word" x="' + (CX1 - 6) + '" y="972" text-anchor="end">bandbreedte</text>' +
            '<path class="c-temp" d="' + temp + '"/>' + '<text class="c-word" x="' + cx(12) + '" y="1068" text-anchor="middle">extra koelen als stroom goedkoop is</text></g>';
        /* aircompressor: alleen op zon */
        s += '<g class="fx-chart" data-chart="zon"><text class="c-ttl" x="64" y="948">ALLEEN OP ZON</text><path class="c-sunA" d="' + sunA + '"/>' +
            block(11, 14, 'c-on', 'AAN') + dayWords() + '</g>';
        /* koelcellen en heftrucks: duurste interval uit, goedkoopste aan */
        s += '<g class="fx-chart" data-chart="prijs"><text class="c-ttl" x="64" y="948">STROOMPRIJS OVER EEN DAG</text>' +
            block(11.5, 14.5, 'c-on', 'HEFTRUCKS LADEN') + block(17, 19.5, 'c-off', 'KOELCELLEN UIT') +
            '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        s += '<g class="fx-chart" data-chart="laad"><text class="c-ttl" x="64" y="948">GOEDKOOPSTE INTERVAL AAN</text>' +
            block(11.5, 14.5, 'c-on', 'HEFTRUCKS LADEN') + block(1, 4.5, 'c-on', 'LADEN') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        s += '<g class="fx-chart" data-chart="koel"><text class="c-ttl" x="64" y="948">DUURSTE INTERVAL UIT</text>' +
            block(17, 19.5, 'c-off', 'KOELCELLEN UIT') + block(6.5, 8, 'c-off', 'UIT') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        return s;
    }

    /* ---------- Grafiek: de piek gaat omlaag ---------- */
    var GV = [0.3, 0.28, 0.28, 0.28, 0.3, 0.35, 0.5, 0.62, 0.66, 0.6, 0.52, 0.48, 0.46, 0.48, 0.55, 0.7, 0.92, 1.1, 1.0, 0.8, 0.6, 0.45, 0.36, 0.32, 0.3];
    var GS = [0.26, 0.25, 0.25, 0.25, 0.26, 0.28, 0.32, 0.34, 0.3, 0.2, 0.12, 0.08, 0.06, 0.08, 0.14, 0.26, 0.38, 0.44, 0.42, 0.38, 0.34, 0.3, 0.28, 0.27, 0.26];
    var GX = function (h) { return 110 + h * 890 / 24; }, GY = function (v) { return 860 - v * 560 / 1.3; };
    function gPath(vals) { return curve(vals.map(function (v, i) { return [GX(i), GY(v)]; })); }
    function graphSVG() {
        return '<svg class="gx" viewBox="0 0 1080 1080" aria-hidden="true">' +
            '<g class="g-leg"><rect x="110" y="236" width="470" height="100" rx="12"/>' +
            '<path d="M136 270 H186" class="g-voorL"/><text x="204" y="279">Afhankelijk van het net</text>' +
            '<path d="M136 312 H186" class="g-slimL"/><text x="204" y="321" class="g-r2">Met SAMBA.Energy</text></g>' +
            '<path class="g-axis" d="M110 860 H1000"/>' +
            '<path class="g-aline" d="M110 ' + GY(1.2) + ' H1000"/><text class="g-alabel" x="1000" y="' + (GY(1.2) - 14) + '" text-anchor="end">HOOGSTE PIEK</text>' +
            '<path class="g-voor" pathLength="1" d="' + gPath(GV) + '"/><path class="g-slim" d="' + gPath(GV) + '"/>' +
            [['nacht', 2.5], ['ochtend', 8.5], ['middag', 13.5], ['avond', 19.5]].map(function (w) { return '<text class="g-word" x="' + GX(w[1]) + '" y="900" text-anchor="middle">' + w[0] + '</text>'; }).join('') +
            '<text class="g-note" x="110" y="960">Illustratie: stroom uit het net over een werkdag</text></svg>';
    }
    function playGraph(root) {
        var voor = root.querySelector('.g-voor'), slim = root.querySelector('.g-slim'), aline = root.querySelector('.g-aline'), al = root.querySelector('.g-alabel'), r2 = root.querySelector('.g-r2');
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var t0 = performance.now();
        cancelAnimationFrame(root._raf);
        function seg(t, a, b) { return Math.max(0, Math.min(1, (t - a) / (b - a))); }
        function eio(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
        function frame(now) {
            var t = reduce ? 9 : (now - t0) / 1000;
            voor.style.strokeDashoffset = (1 - eio(seg(t, 0.2, 1.2))).toFixed(4);
            voor.style.opacity = 1 - 0.65 * eio(seg(t, 1.6, 2.4));
            var m = eio(seg(t, 1.6, 2.9));
            slim.setAttribute('d', gPath(GV.map(function (v, i) { return v + (GS[i] - v) * m; })));
            slim.style.opacity = seg(t, 1.5, 1.7);
            r2.style.opacity = 0.3 + 0.7 * seg(t, 1.5, 1.9);
            var y = GY(1.2 + (0.5 - 1.2) * m);
            aline.setAttribute('d', 'M110 ' + y.toFixed(1) + ' H1000');
            al.setAttribute('y', (y - 14).toFixed(1));
            if (t < 3.2) root._raf = requestAnimationFrame(frame);
        }
        root._raf = requestAnimationFrame(frame);
    }

    /* ---------- Grafiek: verbruik piekt in de namiddag, de zon eerder (zonder getallen) ---------- */
    var USE = [0.3, 0.28, 0.28, 0.28, 0.3, 0.36, 0.48, 0.58, 0.62, 0.6, 0.58, 0.56, 0.56, 0.6, 0.7, 0.86, 1.04, 1.1, 0.96, 0.76, 0.58, 0.46, 0.38, 0.33, 0.3];
    var SUNP = USE.map(function (_, h) { var v = Math.sin((h - 6) / 14 * Math.PI); return h >= 6 && h <= 20 ? Math.max(0, v) * 0.78 : 0; });
    var LIMIT = 0.92;
    function peakSVG() {
        var use = gPath(USE);
        /* alleen de daguren, zodat de vloeiende lijn niet onder de as duikt */
        var sunPts = []; for (var h = 6; h <= 20; h++) sunPts.push([GX(h), GY(SUNP[h])]);
        var sun = curve(sunPts) + ' Z';
        var x0 = GX(15.3), x1 = GX(18.4);
        return '<svg class="gx gx-peak" viewBox="0 0 1080 1080" aria-hidden="true">' +
            '<text class="p-ttl" x="110" y="150">VERBRUIK EN ZONNESTROOM OVER EEN WERKDAG</text>' +
            '<g class="g-leg"><rect x="110" y="186" width="560" height="136" rx="12"/>' +
            '<path d="M136 220 H186" class="g-voorL"/><text x="204" y="229">Verbruik</text>' +
            '<rect x="136" y="250" width="50" height="16" rx="3" class="p-sunL"/><text x="204" y="266">Zonnestroom</text>' +
            '<path d="M136 296 H186" class="p-limL"/><text x="204" y="305">Grens van de aansluiting</text></g>' +
            '<rect class="p-band" x="' + x0.toFixed(1) + '" y="' + GY(1.24).toFixed(1) + '" width="' + (x1 - x0).toFixed(1) + '" height="' + (860 - GY(1.24)).toFixed(1) + '" rx="14"/>' +
            '<text class="p-blbl" x="' + ((x0 + x1) / 2).toFixed(1) + '" y="' + (GY(1.24) - 16).toFixed(1) + '" text-anchor="middle">PIEK</text>' +
            '<path class="p-sun" d="' + sun + '"/>' +
            '<path class="g-axis" d="M110 860 H1000"/>' +
            '<path class="p-lim" d="M110 ' + GY(LIMIT).toFixed(1) + ' H1000"/>' +
            '<path class="p-use" pathLength="1" d="' + use + '"/>' +
            [['nacht', 2.5], ['ochtend', 8], ['middag', 12.5], ['namiddag', 16.8], ['avond', 21]].map(function (w) { return '<text class="g-word" x="' + GX(w[1]) + '" y="900" text-anchor="middle">' + w[0] + '</text>'; }).join('') +
            '<text class="g-note" x="110" y="960">Illustratie: stroom over een werkdag</text></svg>';
    }
    function playPeak(root) {
        root.classList.remove('is-play');
        void root.offsetWidth;
        root.classList.add('is-play');
    }

    /* ---------- Standen van het fabriekje ---------- */
    var BASE = { hall: 1, mast: 1, panels: 1, wires: 1, devs: 1, names: 1, cable: 34, tint: 'net', net: 1, meter: null };
    function S(extra) { var o = {}, k; for (k in BASE) o[k] = BASE[k]; for (k in extra) o[k] = extra[k]; return o; }
    var STURING = { cable: 18, chip: 1, tint: 'zon', net: 0.15, zon: 1, meter: 0.3, tags: ['kwp'] };
    function sturing(extra) { var o = S(STURING), k; for (k in extra) o[k] = extra[k]; return o; }
    var STATES = {
        wie: { hall: 1, beer: 1, tags: ['wie'] },
        aansluiting: S({ cable: 0, cable2: 1, hot: 1, zon: 0.55, exp: 0.6, meter: 0.72, tags: ['conn2', 'kwp'], stagger: true }),
        groot: S({ zon: 0.55, exp: 0.6, meter: 0.72, tags: ['conn1', 'kwp'] }),
        spits: S({ panels: 0.25, hot: 1, netW: 12, focusNet: ['hlt', 'keuken'], meter: 1, tags: ['conn1', 'spits'] }),
        vraag: S({ zon: 0.55, exp: 0.6, meter: 0.72, ghostCable: 1, batt: 'ghost', xpanels: 'ghost', tags: ['conn1', 'kwp', 'q-cable', 'q-batt', 'q-panels'] }),
        /* het probleem: de apparaten kennen we nog niet, de aansluiting is te krap (rood) */
        krap: S({ devs: 0, names: 0, wires: 0, cable: 14, red: 1, gauge: 1, tags: ['krap', 'q-devs'] }),
        /* meten is weten: alleen de apparaten en hun vermogen */
        meten: S({ kw: 1, net: 0.5, zon: 0.55, tint: 'mix', tags: ['inkaart'], stagger: true }),
        ruimte: S({ net: 0.5, zon: 0.55, tint: 'flex', chart: 'dyn', tags: ['kwp'] }),
        sturing: sturing({ tags: ['kwp', 'sturing'], stagger: true }),
        'd-hlt': sturing({ focus: ['hlt'], chart: 'week', meter: null }),
        'd-chiller': sturing({ focus: ['chiller'], chart: 'temp', meter: null }),
        'd-pers': sturing({ focus: ['pers'], chart: 'zon', meter: null }),
        'd-klein': sturing({ focus: ['laad', 'koel'], chart: 'prijs', meter: null }),
        'd-laad': sturing({ focus: ['laad'], chart: 'laad', meter: null }),
        'd-koel': sturing({ focus: ['koel'], chart: 'koel', meter: null }),
        limiet: sturing({ cable: 22, gauge: 1, meter: null, wait: ['laad', 'koel'], tags: ['limiter'] }),
        zonplus: sturing({ xpanels: 1, zonW: 12, net: 0.08, meter: 0.15, tags: ['kwp', 'xkwp'] }),
        batterij: sturing({ xpanels: 1, batt: 'ghost', mastO: 0.5, net: 0.08, meter: 0.15, tags: ['batt-later'] }),
        leeg: {},
        kaart: sturing({ tags: [], meter: null, stagger: true })
    };

    /* Achterkant van de klantkaarten op de voorpagina: klein fabriekje, ingezoomd op de hal */
    var MINI = '30 190 1010 800';
    var PRESETS = {
        oedipus: { mini: true, viewBox: MINI, loads: [
            { id: 'hlt', name: 'Boilervaten', x: 430, y: 560, row: 1 },
            { id: 'pers', name: 'Compressor', x: 810, y: 560, row: 1 },
            { id: 'laad', name: 'Heftrucks', x: 430, y: 790, row: 2 },
            { id: 'chiller', name: 'Koeling', x: 950, y: 318, row: 0 }] },
        factor50: { mini: true, viewBox: MINI, batt: true, loads: [
            { id: 'laad', name: 'Laadpalen', x: 430, y: 560, row: 1 },
            { id: 'asset', name: 'Asset', x: 810, y: 560, row: 1 }] },
        case3: { mini: true, viewBox: MINI, exp: true, loads: [
            { id: 'asset', name: 'Asset', x: 430, y: 560, row: 1 },
            { id: 'asset2', name: 'Asset', x: 810, y: 560, row: 1 }] }
    };

    function Plant(root, opts) {
        opts = opts || {};
        var LOADS = opts.loads || OEDIPUS;
        root.classList.toggle('plant-mini', !!opts.mini);
        root.innerHTML = plantSVG(LOADS, opts.viewBox);
        var svg = root.querySelector('svg');
        function q(c) { return svg.querySelector(c); }
        function qa(c) { return Array.prototype.slice.call(svg.querySelectorAll(c)); }
        /* pillen op maat van hun tekst */
        qa('.fx-tag').forEach(function (g) {
            var t = g.querySelector('text'), r = g.querySelector('rect'), w = t.getComputedTextLength() + 40;
            r.setAttribute('width', w.toFixed(1)); r.setAttribute('x', (parseFloat(t.getAttribute('x')) - w / 2).toFixed(1));
        });
        var el = {
            hall: q('.fx-hall'), mast: q('.fx-mast'), panels: qa('.fx-panels .panel'), xpanels: qa('.fx-xpanels .panel'), xg: q('.fx-xpanels'),
            cable: q('.fx-cable'), cable2: q('.fx-cable2'), ghost: q('.fx-cable-ghost'), hot: q('.fx-cable-hot'),
            wires: q('.fx-wires'), wz: q('.fx-wz'), wa: q('.fx-wa'), batt: q('.fx-batt'), chip: q('.fx-chip'), beer: q('.fx-beer'),
            meter: q('.fx-meter'), mfill: q('.m-fill'), gauge: q('.fx-gauge'),
            flows: { net: q('[data-flow="net"]'), zon: q('[data-flow="zon"]'), accu: q('[data-flow="accu"]'), exp: q('[data-flow="exp"]') },
            charts: qa('.fx-chart'), tags: qa('[data-tag]'), devs: {}, names: {}, kws: {}, waits: {}, fpath: { net: {}, zon: {}, accu: {} }
        };
        LOADS.forEach(function (l) {
            el.devs[l.id] = q('.fx-dev[data-id="' + l.id + '"] .ico');
            el.names[l.id] = q('.fx-name[data-id="' + l.id + '"]');
            el.kws[l.id] = q('.fx-kw[data-id="' + l.id + '"]');
            el.waits[l.id] = q('[data-tag="wacht-' + l.id + '"]');
            ['net', 'zon', 'accu'].forEach(function (f) { el.fpath[f][l.id] = el.flows[f].querySelector('[data-l="' + l.id + '"]'); });
        });
        el.mfill.style.transformOrigin = '262px 1003px';

        function op(node, v, delay) { if (!node) return; node.style.transitionDelay = (delay || 0) + 's'; node.style.opacity = v; }
        var COL = { net: '#00BCD4', zon: '#EEFF41', mix: '#FBFBFB' };

        this.set = function (name) {
            var c = STATES[name] || {};
            var stag = !!c.stagger;
            op(el.hall, c.hall ? 1 : 0); op(el.beer, c.beer ? 1 : 0);
            op(el.mast, c.mast ? (c.mastO || 1) : 0);
            el.panels.forEach(function (p, i) { op(p, c.panels ? c.panels : 0, stag ? 0.3 + i * 0.05 : 0); });
            el.xg.classList.toggle('is-ghost', c.xpanels === 'ghost');
            el.xpanels.forEach(function (p, i) { op(p, c.xpanels ? 1 : 0, c.xpanels === 1 ? 0.2 + i * 0.06 : 0); });
            var batt = c.batt || (opts.batt && c.devs ? 'solid' : null);
            op(el.wires, c.wires ? 1 : 0); op(el.wz, c.panels ? c.panels : 0); op(el.wa, batt ? 0.6 : 0);
            op(el.cable, c.cable ? 1 : 0); el.cable.style.strokeWidth = (c.cable || 34) + 'px';
            op(el.cable2, c.cable2 ? 1 : 0); op(el.ghost, c.ghostCable ? 1 : 0);
            el.hot.classList.toggle('is-on', !!(c.hot || c.red));
            el.hot.classList.toggle('is-red', !!c.red); el.cable.classList.toggle('is-red', !!c.red);
            el.gauge.classList.toggle('is-red', !!c.red);
            el.batt.classList.toggle('is-ghost', batt === 'ghost'); op(el.batt, batt ? 1 : 0);
            op(el.chip, c.chip ? 1 : 0, c.chip ? 0.2 : 0);
            /* apparaten: zichtbaar, kleur naar bron, focus dimt de rest */
            LOADS.forEach(function (l, i) {
                var on = c.devs ? 1 : 0, foc = !c.focus || c.focus.indexOf(l.id) >= 0;
                var flex = l.id !== 'keuken';
                var d = stag ? 0.5 + i * 0.15 : 0;
                op(el.devs[l.id], on ? (foc ? 1 : 0.28) : 0, d);
                var tint = c.tint === 'zon' && !flex ? 'net' : c.tint;
                if (c.focusNet && c.focusNet.indexOf(l.id) >= 0) tint = 'net';
                el.devs[l.id].style.stroke = COL[tint === 'flex' ? 'mix' : tint] || COL.mix;
                el.devs[l.id].classList.toggle('is-flex', c.tint === 'flex' && flex);
                el.devs[l.id].classList.toggle('is-hot', !!(c.focusNet && c.focusNet.indexOf(l.id) >= 0));
                op(el.names[l.id], c.names ? (foc ? 1 : 0.3) : 0, d + 0.1);
                op(el.kws[l.id], (c.kw || (c.focus && foc)) ? 1 : 0, stag ? d + 0.2 : 0);
                op(el.waits[l.id], c.wait && c.wait.indexOf(l.id) >= 0 ? 1 : 0, c.wait ? 0.8 + c.wait.indexOf(l.id) * 1.2 : 0);
                if (el.devs[l.id] && c.wait && c.wait.indexOf(l.id) >= 0) { el.devs[l.id].style.transitionDelay = (0.8 + c.wait.indexOf(l.id) * 1.2) + 's'; el.devs[l.id].style.opacity = 0.3; }
                /* stroom per apparaat */
                var netO = c.net == null ? 0 : c.net, zonO = c.zon || 0;
                if (c.tint === 'zon' && !flex) { netO = 1; zonO = 0.25; }
                if (c.focus && !foc) { netO *= 0.25; zonO *= 0.25; }
                if (c.wait && c.wait.indexOf(l.id) >= 0) { netO = 0; zonO = 0; }
                if (c.focusNet) { netO = c.focusNet.indexOf(l.id) >= 0 ? 1 : 0.55; zonO = 0; }
                op(el.fpath.net[l.id], c.devs ? netO : 0, d);
                op(el.fpath.zon[l.id], c.devs ? zonO : 0, d);
                op(el.fpath.accu[l.id], batt === 'solid' && c.devs && foc ? 0.55 : 0, d);
            });
            el.flows.net.style.strokeWidth = (c.netW || 9) + 'px';
            el.flows.zon.style.strokeWidth = (c.zonW || 9) + 'px';
            op(el.flows.exp.querySelector('path'), c.exp || (opts.exp && c.devs ? 0.8 : 0));
            /* onderin: balk, meter of grafiekje */
            op(el.meter, c.meter == null ? 0 : 1);
            if (c.meter != null) el.mfill.style.transform = 'scaleX(' + c.meter + ')';
            op(el.gauge, c.gauge ? 1 : 0);
            el.gauge.classList.toggle('is-on', !!c.gauge);
            el.charts.forEach(function (g) { op(g, g.getAttribute('data-chart') === c.chart ? 1 : 0, g.getAttribute('data-chart') === c.chart ? 0.3 : 0); });
            el.tags.forEach(function (t) {
                var id = t.getAttribute('data-tag');
                if (id.indexOf('wacht-') === 0) return;
                op(t, c.tags && c.tags.indexOf(id) >= 0 ? 1 : 0, c.tags && c.tags.indexOf(id) >= 0 ? 0.4 : 0);
            });
        };
    }

    /* ---------- Wisselende standen: om de paar seconden de volgende ---------- */
    var HOLD = { sturing: 5200, limiet: 6800 };
    function cycle(plant, list, onChange) {
        var i = 0, timer = null;
        function step() {
            var st = list[i % list.length];
            plant.set(st);
            if (onChange) onChange(st);
            timer = setTimeout(function () { i++; step(); }, HOLD[st] || 5500);
        }
        return {
            start: function () { if (!timer) step(); },
            stop: function () { clearTimeout(timer); timer = null; }
        };
    }

    /* ---------- Optie A: losse beelden; bouwen op als ze in beeld komen ---------- */
    function mountAll() {
        var els = Array.prototype.slice.call(document.querySelectorAll('.plant'));
        if (!els.length) return;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        els.forEach(function (el) {
            var g = el.getAttribute('data-graph');
            if (g === 'namiddag') { el.innerHTML = peakSVG(); el._peak = true; }
            else if (g != null) { el.innerHTML = graphSVG(); el._graph = true; }
            else { el._plant = new Plant(el, PRESETS[el.getAttribute('data-preset')]); }
            el.classList.add('is-off');
        });
        /* data-defer: de pagina zet de stand zelf (bijvoorbeeld bij het omdraaien van een kaart) */
        els = els.filter(function (el) { return !el.hasAttribute('data-defer'); });
        function show(el) {
            if (el._graph) playGraph(el);
            else if (el._peak) playPeak(el);
            else if (el.hasAttribute('data-cycle')) {
                el._cycle = cycle(el._plant, el.getAttribute('data-cycle').split(/\s+/), function (st) {
                    var f = el.closest('figure'); if (f) f.setAttribute('data-now', st);
                });
                el._cycle.start();
            }
            else el._plant.set(el.getAttribute('data-state'));
        }
        if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.remove('is-off'); show(el); }); return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var el = e.target;
                el.classList.toggle('is-off', !e.isIntersecting);
                if (e.isIntersecting && !el._shown) { el._shown = true; show(el); }
                else if (el._cycle) { if (e.isIntersecting) el._cycle.start(); else el._cycle.stop(); }
            });
        }, { threshold: 0.35 });
        els.forEach(function (el) { io.observe(el); });
    }

    window.SambaPlant = { Plant: Plant, STATES: STATES, graphSVG: graphSVG, playGraph: playGraph, peakSVG: peakSVG, playPeak: playPeak, cycle: cycle, mountAll: mountAll };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
    else mountAll();
})();
