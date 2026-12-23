/* ========================================
   Het fabriekje uit de animatie "Meer autonomie" (netmast, kabel, zon,
   batterij, SAMBA), met de apparaten van Oedipus. Gebruikt door optie A
   (losse beelden in de tekst) en optie B (de slider).
   Alleen getallen die Leon noemt plus het vermogen per apparaat.

   Optie A: <div class="plant" data-state="spits"></div>, <div class="plant" data-graph></div>
   of een fabriekje dat om de paar seconden wisselt: <div class="plant" data-cycle="sturing limiet"></div>
   ======================================== */
(function () {
    var BUS = 430, BUS2 = 692, RISER = 260;
    var PX = 566; /* midden van het beeld: daar staan de pillen bovenaan */
    var OEDIPUS = [
        { id: 'hlt', name: 'Boilervaten', kw: '28–42 kW', x: 385, y: 560, row: 1 },
        { id: 'koel', name: 'Koelcellen', kw: '3–4 kW', x: 620, y: 560, row: 1 },
        { id: 'pers', name: 'Aircompressor', kw: '5–9 kW', x: 880, y: 560, row: 1 },
        { id: 'laad', name: 'Heftruckladers', kw: '2–5 kW', x: 360, y: 790, row: 2 },
        { id: 'keuken', name: 'Keuken en taproom', kw: '', x: 720, y: 790, row: 2 },
        { id: 'chiller', name: 'Proceskoeling', kw: '7–14 kW', x: 950, y: 318, row: 0 }
    ];
    var FLEX = ['hlt', 'koel', 'pers', 'laad', 'chiller'];
    var SRC = { net: [[165, 422], [165, BUS]], zon: [[615, 334], [615, BUS]], accu: [[120, 682], [120, BUS]] };
    var ICON = {
        laad: '<rect class="fill" x="-30" y="-46" width="40" height="92" rx="8"/><rect x="-22" y="-34" width="24" height="18" rx="3"/><path d="M-8 -2 L-14 12 H-6 L-12 26"/><path d="M10 -8 C36 -8 38 16 26 28 V36"/><rect class="fill" x="19" y="36" width="14" height="10" rx="2"/>',
        koel: '<rect class="fill" x="-28" y="-46" width="56" height="92" rx="6"/><path d="M-28 -14 H28"/><path d="M-17 -36 V-24 M-17 -4 V14"/><path d="M12 14 V38 M2 20 L22 32 M2 32 L22 20"/>',
        chiller: '<rect class="fill" x="-46" y="-32" width="92" height="68" rx="6"/><path d="M-32 -18 V22 M-20 -18 V22 M-8 -18 V22"/><path d="M24 -14 V18 M10 -6 L38 10 M10 10 L38 -6"/>',
        hlt: '<path class="fill" d="M-28 -28 Q-28 -48 0 -48 Q28 -48 28 -28 V32 Q28 40 20 40 H-20 Q-28 40 -28 32 Z"/><path d="M-20 40 V48 M20 40 V48"/><path d="M0 26 C-14 18 -8 4 0 -8 C8 4 14 18 0 26 Z"/>',
        pers: '<rect class="fill" x="-46" y="-4" width="92" height="40" rx="20"/><path d="M-28 36 V46 M28 36 V46"/><rect class="fill" x="-30" y="-32" width="32" height="28" rx="4"/><circle cx="26" cy="-20" r="11"/><path d="M26 -20 L32 -26 M26 -9 V-4"/>',
        asset: '<rect class="fill" x="-40" y="-36" width="80" height="72" rx="8"/><circle cx="0" cy="0" r="15"/><path d="M0 -15 V-25 M0 15 V25 M-15 0 H-25 M15 0 H25"/>',
        keuken: '<path class="fill" d="M-40 -4 H40 V26 Q40 42 24 42 H-24 Q-40 42 -40 26 Z"/><path d="M-50 -4 H50"/><path d="M-20 -18 q7 -9 0 -18 M0 -18 q7 -9 0 -18 M20 -18 q7 -9 0 -18"/>'
    };
    /* meetapparatuur per apparaat (stand meten), elk net anders: klokjes, een seismograaf, een grafiekje en een
       klokje met grafiekje. Illustratie, geen echte meetdata. Opmaak: .fx-probe in plant.css */
    var PROBE = { hlt: 'combo', chiller: 'seis', pers: 'dial', laad: 'bars', koel: 'dial2' };
    /* alle instrumenten in hetzelfde kastje van 64 x 40 */
    var CASE = '<rect class="pr-case" x="-32" y="-20" width="64" height="40" rx="7"/>';
    function trace(vals, x0, step) { return 'M' + vals.map(function (v, i) { return (x0 + i * step) + ' ' + v; }).join(' L'); }
    function probeSVG(type) {
        if (type === 'dial') return CASE + '<circle class="pr-face" r="15"/><path class="pr-ticks" d="M-10 -4 L-7 -3 M0 -11 V-8 M10 -4 L7 -3"/>' +
            '<path class="pr-needle" d="M0 0 V-11"/><circle class="pr-hub" r="2.5"/>';
        if (type === 'dial2') return CASE + '<path class="pr-ticks" d="M-17 10 A17 17 0 0 1 17 10 M-12 -1 L-10 1 M0 -6 V-3 M12 -1 L10 1"/>' +
            '<path class="pr-needle n2" d="M0 10 V-3"/><circle class="pr-hub" cy="10" r="3"/>';
        if (type === 'seis') {
            var w = 'M-24 0';
            for (var x = -22; x <= 24; x += 2) w += ' L' + x + ' ' + (7 * Math.sin((x + 24) / 48 * Math.PI * 3)).toFixed(1);
            return CASE + '<rect class="pr-screen" x="-26" y="-14" width="52" height="28" rx="3"/>' +
                '<path class="pr-grid" d="M-26 0 H26"/><path class="pr-trace" pathLength="1" d="' + w + '"/>' +
                '<g class="pr-pen"><path d="M30 -8 V8"/><circle cx="30" cy="0" r="2.6"/></g>';
        }
        if (type === 'bars') {
            var bars = '';
            for (var i = 0; i < 5; i++) bars += '<rect class="pr-bar b' + (i + 1) + '" x="' + (-24.5 + i * 10.5) + '" y="-10" width="7" height="22" rx="1.5"/>';
            return CASE + '<rect class="pr-screen" x="-26" y="-14" width="52" height="28" rx="3"/>' + bars;
        }
        /* combo: klein klokje links, schermpje met lijn rechts */
        return CASE + '<circle class="pr-face" cx="-16" cy="0" r="12"/><path class="pr-needle n3" d="M-16 0 V-9"/><circle class="pr-hub" cx="-16" cy="0" r="2.5"/>' +
            '<rect class="pr-screen" x="-1" y="-14" width="27" height="28" rx="3"/><path class="pr-grid" d="M-1 4 H26"/>' +
            '<path class="pr-trace" pathLength="1" d="' + trace([4, 4, -7, -7, -7, 4, 4, -7, -7, 4, 4, 4, -7], 2, 1.75) + '"/>';
    }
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
        /* viewBox: de tekening (mast links tot rechterwand hal, pillen tot balken) staat in het midden */
        var s = '<svg class="fx" viewBox="' + (vb || '46 97 1040 1040') + '" aria-hidden="true"><g class="fx-root">';
        s += '<path class="fx-hall" d="M230 370 L230 300 L490 370 L490 300 L750 370 L750 300 L1010 370 L1010 930 L230 930 Z"/>';
        s += '<g class="fx-panels">' + panelPolys(0).map(function (p) { return '<polygon class="panel" points="' + p + '"/>'; }).join('') + '</g>';
        s += '<g class="fx-xpanels">' + panelPolys(26).map(function (p) { return '<polygon class="panel" points="' + p + '"/>'; }).join('') + '</g>';
        /* kabels: twee kleine aansluitingen, of een grote; een spookkabel voor "groter?" */
        s += '<path class="fx-cable-ghost" d="M165 422 L165 430 L232 430"/>';
        s += '<path class="fx-cable-hot" d="M165 422 L165 430 L232 430"/>';
        s += '<g class="fx-cable2"><path class="cable" d="M155 422 L155 424 L232 424"/><path class="cable" d="M175 422 L175 440 L232 440"/></g>';
        s += '<path class="fx-cable cable" d="M165 422 L165 430 L232 430"/>';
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
        s += '<g class="flow f-zon" data-flow="exp"><path d="' + pts(SRC.zon.concat([[165, BUS], [165, 422], [165, 350]])) + '"/></g>';
        LOADS.forEach(function (l) {
            /* fx-hit: onzichtbaar vlak over icoon en naam, alleen actief met data-hover */
            var hit = l.row === 0 ? '<rect class="fx-hit" x="-80" y="-100" width="160" height="150" rx="16"/>' : '<rect class="fx-hit" x="-80" y="-62" width="160" height="176" rx="16"/>';
            s += '<g class="fx-dev" data-id="' + l.id + '" transform="translate(' + l.x + ' ' + l.y + ')">' + hit + '<g class="ico">' + ICON[l.id] + '</g></g>';
            var ny = l.row === 0 ? l.y - 72 : l.y + 72, ky = l.row === 0 ? l.y - 46 : l.y + 96;
            s += '<text class="fx-name" data-id="' + l.id + '" x="' + l.x + '" y="' + ny + '" text-anchor="middle">' + esc(l.name) + '</text>';
            if (l.kw) s += '<text class="fx-kw" data-id="' + l.id + '" x="' + l.x + '" y="' + ky + '" text-anchor="middle">' + esc(l.kw) + '</text>';
            /* vraagteken op de plek van het apparaat (stand krap: de apparaten kennen we nog niet) */
            s += '<g class="fx-qd" transform="translate(' + l.x + ' ' + l.y + ')"><text class="qd" y="24" text-anchor="middle">?</text></g>';
            s += pill('wacht-' + l.id, l.x, l.y - (l.row === 0 ? 56 : 66), 'WACHT', 'pill-wait');
        });
        /* meetapparatuur naast elk flexibel apparaat (alleen in stand meten), met een korte meetdraad */
        LOADS.forEach(function (l) {
            var type = PROBE[l.id];
            if (!type) return;
            /* proceskoeling (op het dak): iets verder en lager, vrij van het apparaat en net boven de hoek van de hal */
            var hw = 32, dx = l.row === 0 ? 60 + hw : 48 + hw, dy = l.row === 0 ? 30 : -34;
            s += '<g class="fx-probe pr-' + type + '" data-id="' + l.id + '" transform="translate(' + (l.x + dx) + ' ' + (l.y + dy) + ')">' +
                '<path class="pr-lead" d="M' + (-hw) + ' 6 Q' + (-hw - 5) + ' 14 ' + (-hw - 12) + ' 10"/><g class="pr-body">' + probeSVG(type) + '</g></g>';
        });
        s += '<g class="fx-mast" transform="translate(165 340)"><g class="ico">' + PYLON + '</g></g>';
        s += '<g class="fx-batt" transform="translate(120 740)"><g class="ico">' + ACCU + '</g></g>';
        s += '<g class="fx-chip"><circle cx="270" cy="396" r="21"/><image href="/images/cases/samba-logo.png" x="253" y="379" width="34" height="34"/><text x="302" y="404">SAMBA.Energy</text></g>';
        s += '<text class="fx-beer" x="620" y="735" text-anchor="middle">🍺</text>';
        s += '<text class="fx-note" data-tag="wie" x="620" y="812" text-anchor="middle">Brouwerij · restaurant · bar · winkel · evenementen</text>';
        s += lines('conn2', 120, 190, ['Twee aansluitingen', '3 × 80 A'], 'note-net');
        s += lines('conn1', 120, 190, ['Eén aansluiting', '3 × 210 A'], 'note-net');
        s += '<text class="fx-note note-sun" data-tag="kwp" x="615" y="262" text-anchor="middle">50 kWp</text>';
        s += lines('zonsys', 615, 212, ['Zonnesysteem', '50 kWp'], 'note-sun');
        s += '<text class="fx-note note-sun" data-tag="xkwp" x="615" y="232" text-anchor="middle">+ 27–76 kWp</text>';
        /* batterij: label onder de batterij (geen kruis door het net meer) */
        s += lines('batt-backup', 120, 838, ['Batterij', 'met genset', 'als back-up'], 'note-batt');
        /* flexcontract: de afgesproken grens en de vergoeding */
        s += '<text class="fx-note note-sun" data-tag="flexgrens" x="776" y="1016" text-anchor="middle">AFSPRAAK</text>';
        s += '<text class="fx-note note-sun" data-tag="flexfee" x="620" y="985" text-anchor="middle">+ vergoeding per kW</text>';
        s += '<text class="fx-q" data-tag="q-cable" x="176" y="488" text-anchor="middle">?</text>';
        s += '<text class="fx-q" data-tag="q-batt" x="196" y="700" text-anchor="middle">?</text>';
        s += '<text class="fx-q" data-tag="q-panels" x="700" y="246" text-anchor="middle">?</text>';
        s += lines('batt-adv', 120, 838, ['Batterij?', 'back-up en', 'kostenoptimalisatie']);
        s += lines('batt-later', 120, 838, ['Batterij', 'later eenvoudig', 'toe te voegen']);
        s += '<text class="fx-q q-big" data-tag="q-devs" x="620" y="700" text-anchor="middle">?</text>';
        /* pillen bovenaan: buiten fx-root, zodat ze in elke stand op dezelfde hoogte staan */
        var pills = '';
        pills += pill('spits', PX, 160, 'SPITS AAN HET EIND VAN DE DAG');
        /* aansluiting bijna vol: groter, midden tussen bovenrand (y 97) en de mast (in stand krap ~y 267) */
        pills += pill('krap', PX, 188, 'AANSLUITING BIJNA VOL?', 'pill-warn pill-big');
        /* wisselt om en om met 'aansluiting bijna vol?' (zie alt in stand krap) */
        pills += pill('duurzaam', PX, 188, 'WAT ZIJN NU DE BESTE MANIEREN OM TE VERDUURZAMEN?', 'pill-big');
        /* deep dive: groter, midden tussen bovenrand (y 97) en de tekst 'Zonnesysteem' (in stand meten ~y 281) */
        pills += pill('inkaart', PX, 195, 'RESULTATEN SLIM MET ENERGIE DEEP DIVE', 'pill-big');
        /* adviezen bij Meten is weten: per opengeklapt advies een eigen stand */
        pills += pill('meerzon', PX, 178, 'MEER ZONNEPANELEN', 'pill-big');
        pills += pill('klaar', PX, 178, 'BATTERIJ STAAT KLAAR', 'pill-big');
        pills += pill('backup', PX, 178, 'STROOMUITVAL: DE BATTERIJ NEEMT OVER', 'pill-warn pill-big');
        pills += pill('flexc', PX, 178, 'FLEXCONTRACT MET DE NETBEHEERDER', 'pill-big');
        pills += pill('flex', PX, 160, 'FLEXIBEL VERMOGEN 45 TOT 71 KW');
        /* sturing en grid limiter (Implementatie): groter, midden tussen bovenrand (brede beeld: y 74) en de
           bovenkant van de tekening ('50 kWp' en de mast, in stand sturing/limiet ~y 270) */
        pills += pill('limiter', PX, 178, 'GRID LIMITER BEWAAKT NETAANSLUITING', 'pill-big');
        pills += pill('sturing', PX, 178, 'SIMBA STUURT OP ZON EN PRIJS', 'pill-big');
        /* onderin: twee balken even breed als de hal (x 230 tot 1010), labels erboven.
           Eén balk: midden onder de hal. Twee tegelijk: .is-top en .is-low in plant.css */
        s += '<g class="fx-meter"><text class="m-net" x="230" y="1016">UIT HET NET</text><text class="m-sun" x="1010" y="1016" text-anchor="end">EIGEN OPWEK</text>' +
            '<rect class="m-own" x="230" y="1026" width="780" height="26" rx="13"/><rect class="m-fill" x="230" y="1026" width="780" height="26" rx="13"/></g>';
        /* de aansluiting met de grens (grid limiter); de grens op 95% van de balk */
        s += '<g class="fx-gauge"><text class="m-net" x="230" y="1016">AANSLUITING<tspan class="g-safe"> BEWAAKT</tspan></text><text class="g-lbl" x="971" y="1016" text-anchor="middle">GRENS</text>' +
            '<rect class="g-bg" x="230" y="1026" width="780" height="26" rx="13"/><rect class="g-fill" x="230" y="1026" width="780" height="26" rx="13"/>' +
            '<path class="g-limit" d="M971 1020 V1058"/></g>';
        s += charts();
        s += '</g>' + pills + '</svg>';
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
    var CX0 = 230, CX1 = 1010, CT = 968, CB = 1042;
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
        s += '<g class="fx-chart" data-chart="dyn"><text class="c-ttl" x="' + CX0 + '" y="948">DYNAMISCHE STROOMPRIJS OVER EEN DAG</text>' +
            block(10, 15, 'c-on', 'HIER BROUWEN') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        /* boilervaten: een week, vooral in het weekend */
        var days = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], sun = [0.55, 0.7, 0.45, 0.6, 0.75, 0.9, 0.85], on = [0, 0.3, 0, 0, 0.35, 0.85, 0.8];
        var cw = (CX1 - CX0) / 7, wk = '<g class="fx-chart" data-chart="week"><text class="c-ttl" x="' + CX0 + '" y="948">EEN WEEK: OPWARMEN OP ZONNESTROOM, VOORAL IN HET WEEKEND</text>';
        days.forEach(function (d, i) {
            var x = CX0 + i * cw + 10, w = cw - 20;
            wk += '<rect class="c-sun" x="' + x + '" y="' + cy(sun[i]) + '" width="' + w + '" height="' + (CB - cy(sun[i])) + '" rx="6"/>';
            if (on[i]) wk += '<rect class="c-on" x="' + (x + 18) + '" y="' + cy(on[i]) + '" width="' + (w - 36) + '" height="' + (CB - cy(on[i])) + '" rx="5"/>';
            wk += '<text class="c-word" x="' + (x + w / 2) + '" y="1072" text-anchor="middle">' + d + '</text>';
        });
        s += wk + '</g>';
        /* chiller: doeltemperatuur mag 1 of 2 graden schuiven */
        var temp = curve([0, 3, 6, 9, 12, 15, 18, 21, 24].map(function (h, i) { return [cx(h), [1000, 1012, 1018, 990, 984, 990, 1018, 1010, 1000][i]]; }));
        s += '<g class="fx-chart" data-chart="temp"><text class="c-ttl" x="' + CX0 + '" y="948">DOELTEMPERATUUR MAG 1 OF 2 GRADEN SCHUIVEN</text>' +
            '<rect class="c-band" x="' + CX0 + '" y="978" width="' + (CX1 - CX0) + '" height="44" rx="8"/><path class="c-target" d="M' + CX0 + ' 1000 H' + CX1 + '"/>' +
            '<text class="c-word" x="' + (CX1 - 6) + '" y="972" text-anchor="end">bandbreedte</text>' +
            '<path class="c-temp" d="' + temp + '"/>' + '<text class="c-word" x="' + cx(12) + '" y="1068" text-anchor="middle">extra koelen als stroom goedkoop is</text></g>';
        /* aircompressor: alleen op zon */
        s += '<g class="fx-chart" data-chart="zon"><text class="c-ttl" x="' + CX0 + '" y="948">ALLEEN OP ZON</text><path class="c-sunA" d="' + sunA + '"/>' +
            block(11, 14, 'c-on', 'AAN') + dayWords() + '</g>';
        /* koelcellen en heftrucks: duurste interval uit, goedkoopste aan */
        s += '<g class="fx-chart" data-chart="prijs"><text class="c-ttl" x="' + CX0 + '" y="948">STROOMPRIJS OVER EEN DAG</text>' +
            block(11.5, 14.5, 'c-on', 'HEFTRUCKS LADEN') + block(17, 19.5, 'c-off', 'KOELCELLEN UIT') +
            '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        s += '<g class="fx-chart" data-chart="laad"><text class="c-ttl" x="' + CX0 + '" y="948">GOEDKOOPSTE INTERVAL AAN</text>' +
            block(11.5, 14.5, 'c-on', 'HEFTRUCKS LADEN') + block(1, 4.5, 'c-on', 'LADEN') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        s += '<g class="fx-chart" data-chart="koel"><text class="c-ttl" x="' + CX0 + '" y="948">DUURSTE INTERVAL UIT</text>' +
            block(17, 19.5, 'c-off', 'KOELCELLEN UIT') + block(6.5, 8, 'c-off', 'UIT') + '<path class="c-price" d="' + price + '"/>' + dayWords() + '</g>';
        /* iets lager, zodat er ruimte is tussen de hal en de grafiekjes */
        return '<g transform="translate(0 24)">' + s + '</g>';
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
        /* het vraagstuk: de aansluiting komt dicht bij de grens (oranje, nooit eroverheen). Op de plek van de
           apparaten grijze vraagtekens; als de piek omhoog gaat poppen ze oranje op. Alleen de aansluitingsbalk;
           de balk uit het net / eigen opwek staat (stil) bij de energiescan. */
        krap: S({ devs: 0, names: 0, wires: 1, net: 0, qdevs: 1, peak: 1, cable: 14, warn: 1, gauge: 1, tags: ['krap'], alt: ['krap', 'duurzaam'] }),
        /* meten is weten: alleen de apparaten en hun vermogen */
        /* met de vaste balk uit het net / eigen opwek: wat de meting liet zien (staat stil) */
        meten: S({ kw: 1, net: 0.5, zon: 0.55, tint: 'mix', meter: 0.8, keepCenter: 1, tags: ['inkaart', 'zonsys'], stagger: true }),
        /* de vier adviezen (Meten is weten, advies openklappen) */
        'adv-zon': sturing({ xpanels: 1, zonW: 12, net: 0.08, meter: 0.15, tags: ['kwp', 'xkwp', 'meerzon'] }),
        /* advies batterij (nog even niet), twee standen om en om: de aansluiting blijft door de sturing ruim
           onder de grens (blauwe balk, bewaakt) en de batterij staat stil klaar; bij stroomuitval neemt hij
           koeling en koelcellen over */
        'adv-batt': sturing({ batt: 'solid', battIdle: 1, cable: 18, gauge: 1, safe: 1, meter: null, tags: ['klaar', 'batt-backup'] }),
        'adv-backup': sturing({ batt: 'solid', holdBar: 1, mastO: 0.3, cable: 0, net: 0, zon: 0, tint: 'accu', focus: ['chiller', 'koel'], meter: null, chip: 1, tags: ['backup', 'batt-backup'] }),
        'adv-flex': sturing({ cable: 22, gauge: 1, flexLimit: 1, meter: null, wait: ['laad', 'pers'], tags: ['flexc', 'flexgrens', 'flexfee'] }),
        ruimte: S({ net: 0.5, zon: 0.55, tint: 'flex', chart: 'dyn', tags: ['kwp'] }),
        sturing: sturing({ tags: ['kwp', 'sturing'], stagger: true }),
        /* apparaat aangewezen (data-hover): gelijk aan sturing, alleen dat apparaat uitgelicht (geen grafiekje) */
        'd-hlt': sturing({ focus: ['hlt'], tags: ['kwp', 'sturing'] }),
        'd-chiller': sturing({ focus: ['chiller'], tags: ['kwp', 'sturing'] }),
        'd-pers': sturing({ focus: ['pers'], tags: ['kwp', 'sturing'] }),
        'd-klein': sturing({ focus: ['laad', 'koel'], tags: ['kwp', 'sturing'] }),
        'd-laad': sturing({ focus: ['laad'], tags: ['kwp', 'sturing'] }),
        'd-koel': sturing({ focus: ['koel'], tags: ['kwp', 'sturing'] }),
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
        /* pillen op maat van hun tekst. Is de tekening nog verborgen (bijvoorbeeld achter het
           inlogscherm), dan meet alles 0: dan bij de eerstvolgende stand opnieuw meten */
        var pillsOk = false;
        function fitPills() {
            var ok = true;
            qa('.fx-tag').forEach(function (g) {
                var t = g.querySelector('text'), r = g.querySelector('rect');
                if (!t || !r) return;
                var len = t.getComputedTextLength(); if (!len) ok = false;
                var w = len + 40;
                r.setAttribute('width', w.toFixed(1)); r.setAttribute('x', (parseFloat(t.getAttribute('x')) - w / 2).toFixed(1));
            });
            pillsOk = ok;
        }
        fitPills();
        var el = {
            root: q('.fx-root'), probes: qa('.fx-probe'), qds: qa('.fx-qd .qd'),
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
        el.mfill.style.transformOrigin = '230px 1039px';

        function op(node, v, delay) { if (!node) return; node.style.transitionDelay = (delay || 0) + 's'; node.style.opacity = v; }
        var altTimer = null;
        var COL = { net: '#00BCD4', zon: '#EEFF41', mix: '#FBFBFB', grey: '#6E6E6E', accu: '#6FD3A0' };

        this.set = function (name) {
            if (!pillsOk) fitPills();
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
            el.hot.classList.toggle('is-on', !!(c.hot || c.warn));
            el.hot.classList.toggle('is-warn', !!c.warn); el.cable.classList.toggle('is-warn', !!c.warn);
            el.gauge.classList.toggle('is-warn', !!c.warn);
            /* piek: apparaten kleuren mee met de oranje balk, de balk eigen opwek beweegt tegengesteld */
            svg.classList.toggle('is-peak', !!c.peak); el.meter.classList.toggle('is-sync', !!c.peak);
            /* meten: klokjes poppen net na elkaar op en blijven dansen */
            svg.classList.toggle('is-measure', !!c.measure);
            /* vraagtekens: net na elkaar oppoppen bij de piek, om en om een andere dans */
            svg.classList.toggle('is-qdevs', !!c.qdevs);
            el.qds.forEach(function (t, i) {
                t.style.animationDelay = c.qdevs && c.peak ? (i * 0.15 - 0.4).toFixed(2) + 's' : '';
                t.style.animationName = c.qdevs && c.peak ? (i % 2 ? 'fxQPopB' : 'fxQPopA') : '';
            });
            el.probes.forEach(function (g, i) {
                var b = g.querySelector('.pr-body'), d = 0.9 + i * 0.25;
                b.style.animationDelay = c.measure ? d + 's, ' + (d + 0.7) + 's' : '';
            });
            /* verticaal centreren: zonder balken of grafiekje onderin zakt de tekening wat */
            /* keepCenter (meten): de tekening blijft staan waar hij stond; de balk past er nog net onder */
            /* holdBar: geen balk, maar de tekening blijft staan alsof er één is (wisselstand zonder sprong) */
            var bottom = c.keepCenter ? 930 : c.chart ? 1100 : (c.gauge && c.meter != null) ? 1082 : (c.gauge || c.meter != null || c.holdBar) ? 1052 : 930;
            el.root.style.transform = 'translateY(' + (c.devs || c.qdevs ? Math.round(617 - (134 + bottom) / 2) : 0) + 'px)';
            /* aansluiting en balk tegelijk: de aansluiting iets omhoog, de balk eronder */
            var both = !!c.gauge && c.meter != null;
            el.gauge.classList.toggle('is-top', both); el.meter.classList.toggle('is-low', both);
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
                /* piek: net na elkaar opploppen, om en om een andere dans */
                el.devs[l.id].style.animationDelay = c.peak ? (i * 0.15 - 0.4).toFixed(2) + 's' : '';
                el.devs[l.id].style.animationName = c.peak ? (i % 2 ? 'fxDevPopB' : 'fxDevPopA') : '';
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
                op(el.fpath.accu[l.id], batt === 'solid' && !c.battIdle && c.devs && foc ? 0.55 : 0, d);
            });
            el.flows.net.style.strokeWidth = (c.netW || 9) + 'px';
            el.flows.zon.style.strokeWidth = (c.zonW || 9) + 'px';
            op(el.flows.exp.querySelector('path'), c.exp || (opts.exp && c.devs ? 0.8 : 0));
            /* onderin: balk, meter of grafiekje */
            op(el.meter, c.meter == null ? 0 : 1);
            if (c.meter != null) el.mfill.style.transform = 'scaleX(' + c.meter + ')';
            op(el.gauge, c.gauge ? 1 : 0);
            el.gauge.classList.toggle('is-on', !!c.gauge);
            el.gauge.classList.toggle('is-flex', !!c.flexLimit);
            el.gauge.classList.toggle('is-safe', !!c.safe);
            el.charts.forEach(function (g) { op(g, g.getAttribute('data-chart') === c.chart ? 1 : 0, g.getAttribute('data-chart') === c.chart ? 0.3 : 0); });
            el.tags.forEach(function (t) {
                var id = t.getAttribute('data-tag');
                if (id.indexOf('wacht-') === 0) return;
                op(t, c.tags && c.tags.indexOf(id) >= 0 ? 1 : 0, c.tags && c.tags.indexOf(id) >= 0 ? 0.4 : 0);
            });
            /* alt: twee pillen om en om op dezelfde plek; de eerste staat in tags */
            clearInterval(altTimer); altTimer = null;
            if (c.alt) {
                var pa = q('[data-tag="' + c.alt[0] + '"]'), pb = q('[data-tag="' + c.alt[1] + '"]'), k = 0;
                altTimer = setInterval(function () { k = 1 - k; op(k ? pa : pb, 0); op(k ? pb : pa, 1, 0.45); }, 3500);
            }
        };
    }

    /* ---------- Wisselende standen: om de paar seconden de volgende ---------- */
    var HOLD = { sturing: 5200, limiet: 6800, 'adv-batt': 6800, 'adv-backup': 5200 };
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

    /* ---------- Apparaten aanwijzen: <div class="plant" data-hover="hlt chiller ..."> ----------
       Muis erover, focus of tik: het fabriekje toont dat apparaat (stand d-<id>) en stuurt
       het event "plant:dev" met detail.id, zodat de pagina de uitleg kan tonen.
       Muis eraf: na even wachten gaat het wisselen (data-cycle) verder. */
    function hover(el) {
        var ids = el.getAttribute('data-hover').split(/\s+/), fig = el.closest('figure'), cur = null, resume = null;
        function pick(id) {
            clearTimeout(resume);
            if (el._cycle) el._cycle.stop();
            if (cur !== id) { el._plant.set(STATES['d-' + id] ? 'd-' + id : 'kaart'); cur = id; }
            if (fig) fig.setAttribute('data-now', 'sturing');
            el.dispatchEvent(new CustomEvent('plant:dev', { bubbles: true, detail: { id: id } }));
        }
        function off() {
            clearTimeout(resume);
            resume = setTimeout(function () {
                cur = null;
                if (el._cycle) el._cycle.start(); else if (el.hasAttribute('data-state')) el._plant.set(el.getAttribute('data-state'));
                el.dispatchEvent(new CustomEvent('plant:dev', { bubbles: true, detail: { id: null } }));
            }, 900);
        }
        ids.forEach(function (id) {
            var g = el.querySelector('.fx-dev[data-id="' + id + '"]'), n = el.querySelector('.fx-name[data-id="' + id + '"]');
            if (!g) return;
            g.classList.add('is-hoverable');
            g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
            g.setAttribute('aria-label', (n ? n.textContent : id) + ': toon uitleg');
            ['mouseenter', 'focus', 'click'].forEach(function (ev) { g.addEventListener(ev, function () { pick(id); }); });
            g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(id); } });
            ['mouseleave', 'blur'].forEach(function (ev) { g.addEventListener(ev, off); });
        });
    }

    /* ---------- Optie A: losse beelden; bouwen op als ze in beeld komen ---------- */
    function mountAll() {
        var els = Array.prototype.slice.call(document.querySelectorAll('.plant'));
        if (!els.length) return;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        els.forEach(function (el) {
            if (el.hasAttribute('data-graph')) { el.innerHTML = graphSVG(); el._graph = true; }
            else {
                /* data-viewbox: breder beeld, bijvoorbeeld "0 0 1700 1080" laat rechts ruimte voor tekst */
                var o = PRESETS[el.getAttribute('data-preset')], vb = el.getAttribute('data-viewbox');
                if (vb) { var c = {}, k; for (k in (o || {})) c[k] = o[k]; c.viewBox = vb; o = c; }
                el._plant = new Plant(el, o);
            }
            el.classList.add('is-off');
            if (el._plant && el.hasAttribute('data-hover')) hover(el);
        });
        /* data-defer: de pagina zet de stand zelf (bijvoorbeeld bij het omdraaien van een kaart) */
        els = els.filter(function (el) { return !el.hasAttribute('data-defer'); });
        function show(el) {
            if (el._graph) playGraph(el);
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

    window.SambaPlant = { Plant: Plant, STATES: STATES, graphSVG: graphSVG, playGraph: playGraph, cycle: cycle, mountAll: mountAll };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
    else mountAll();
})();
