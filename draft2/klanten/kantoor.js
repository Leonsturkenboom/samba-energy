/* ========================================
   Het kantoorpand uit het Factor 50-verhaal: dezelfde stijl en animaties als het fabriekje van Oedipus
   (plant.css), maar een kantoor met plat dak, zonnepanelen, warmtepomp, airco's en een
   parkeerrij met laadpalen voor het wagenpark. Netmast (3 × 80 A) en batterij (260 kWh) links.
   Los van plant.js, zodat de Oedipus-pagina's niet veranderen.

   Gebruik: <div class="plant" data-state="krap"></div>; de pagina kan wisselen met
   window.SambaPlant.cycle(el._plant, ['zonder', 'met']).
   Illustratie: geen echte meetdata, alleen de getallen uit het verhaal.
   ======================================== */
(function () {
    var BUS = 430, BUS2 = 692, RISER = 260;
    var PX = 566; /* midden van het beeld: daar staan de pillen bovenaan */
    var LOADS = [
        { id: 'wp', name: 'Warmtepomp', kw: '', x: 385, y: 560, row: 1 },
        { id: 'airco', name: 'Airco’s', kw: '', x: 640, y: 560, row: 1 },
        { id: 'kantoor', name: 'Kantoor', kw: '', x: 885, y: 560, row: 1 },
        { id: 'laad', name: 'Laadpalen', kw: '20 palen', x: 620, y: 850, row: 2, w: 500 }
    ];
    var BASELOAD = 'kantoor'; /* gewoon verbruik: schuift niet mee */
    var SRC = { net: [[165, 422], [165, BUS]], zon: [[470, 300], [470, BUS]], accu: [[120, 682], [120, BUS]] };

    /* parkeerrij: vijf plekken met laadpaal en auto, aan één voedingsrail */
    function wagenpark() {
        var s = '<path d="M-230 -52 H230"/>';
        [-200, -100, 0, 100, 200].forEach(function (b) {
            s += '<path d="M' + (b - 30) + ' -52 V-40"/>' +
                '<rect class="fill" x="' + (b - 40) + '" y="-40" width="20" height="62" rx="4"/>' +
                '<path d="M' + (b - 34) + ' -26 H' + (b - 26) + '"/>' +
                '<path d="M' + (b - 20) + ' -12 C' + (b - 8) + ' -12 ' + (b - 10) + ' 4 ' + (b - 4) + ' 6"/>' +
                '<path class="fill" d="M' + (b - 14) + ' 30 V14 Q' + (b - 14) + ' 6 ' + (b - 6) + ' 4 L' + (b + 4) + ' -10 Q' + (b + 8) + ' -16 ' + (b + 16) + ' -16 H' + (b + 30) +
                ' Q' + (b + 38) + ' -16 ' + (b + 42) + ' -8 L' + (b + 48) + ' 4 Q' + (b + 56) + ' 6 ' + (b + 56) + ' 14 V30 Z"/>' +
                '<circle class="fill" cx="' + (b) + '" cy="32" r="8"/><circle class="fill" cx="' + (b + 42) + '" cy="32" r="8"/>';
        });
        return s;
    }
    var ICON = {
        wp: '<rect class="fill" x="-46" y="-36" width="92" height="72" rx="8"/><circle cx="-12" cy="0" r="24"/>' +
            '<path d="M-12 -24 V24 M-36 0 H12 M-29 -17 L5 17 M-29 17 L5 -17"/><path d="M24 -20 H36 M24 -8 H36 M24 4 H36 M24 16 H36"/><path d="M-30 36 V46 M30 36 V46"/>',
        airco: '<rect class="fill" x="-46" y="-34" width="92" height="44" rx="12"/><path d="M-32 -2 H32"/>' +
            '<path d="M-28 22 q7 8 0 16 M0 22 q7 8 0 16 M28 22 q7 8 0 16"/><path d="M0 -26 V-12 M-6 -23 L6 -15 M6 -23 L-6 -15"/>',
        kantoor: '<rect class="fill" x="-44" y="-42" width="88" height="58" rx="6"/><path d="M-30 -26 H10 M-30 -12 H22 M-30 2 H0"/><path d="M0 16 V32 M-24 36 H24"/>',
        laad: wagenpark()
    };
    /* meetapparatuur (stand meten) */
    var PROBE = { wp: 'combo', airco: 'seis', laad: 'bars' };
    var CASE = '<rect class="pr-case" x="-32" y="-20" width="64" height="40" rx="7"/>';
    function trace(vals, x0, step) { return 'M' + vals.map(function (v, i) { return (x0 + i * step) + ' ' + v; }).join(' L'); }
    function probeSVG(type) {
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
        return CASE + '<circle class="pr-face" cx="-16" cy="0" r="12"/><path class="pr-needle n3" d="M-16 0 V-9"/><circle class="pr-hub" cx="-16" cy="0" r="2.5"/>' +
            '<rect class="pr-screen" x="-1" y="-14" width="27" height="28" rx="3"/><path class="pr-grid" d="M-1 4 H26"/>' +
            '<path class="pr-trace" pathLength="1" d="' + trace([4, 4, -7, -7, -7, 4, 4, -7, -7, 4, 4, 4, -7], 2, 1.75) + '"/>';
    }
    var PYLON = '<path d="M-26 80 L-8 -82 H8 L26 80"/><path d="M-42 -58 H42 M-32 -26 H32"/><path d="M-42 -58 V-46 M42 -58 V-46 M-32 -26 V-14 M32 -26 V-14"/><path d="M-22 46 L17 8 M22 46 L-17 8 M-15 -6 L11 -40 M15 -6 L-11 -40"/>';
    var ACCU = '<rect class="fill" x="-38" y="-60" width="76" height="120" rx="10"/><path d="M-12 -60 V-70 H12 V-60"/><path d="M-26 -16 H26 M-26 16 H26"/>';

    function pts(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
    function route(src, l) {
        if (l.row === 1) return src.concat([[l.x, BUS], [l.x, l.y - 50]]);
        return src.concat([[RISER, BUS], [RISER, BUS2], [l.x, BUS2], [l.x, l.y - 52]]);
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
    /* zonnepanelen schuin op het platte dak, linkerhelft */
    function panelPolys() {
        var out = [];
        for (var k = 0; k < 7; k++) {
            var xa = 262 + 66 * k;
            out.push([xa, 296, xa + 56, 296, xa + 64, 270, xa + 8, 270].join(' '));
        }
        return out;
    }

    /* ---------- Het kantoorpand ---------- */
    function plantSVG() {
        var s = '<svg class="fx" viewBox="46 97 1040 1040" aria-hidden="true"><g class="fx-root">';
        /* gebouw met dakrand en een rij ramen bovenin; de parkeerrij staat ervoor (lager in beeld) */
        var win = '';
        for (var x = 520; x <= 960; x += 64) win += '<rect x="' + x + '" y="322" width="44" height="32" rx="4"/>';
        s += '<g class="fx-hall"><path d="M230 300 H1010 V760 H230 Z"/><path class="fx-roof" d="M222 300 H1018"/><g class="fx-win">' + win + '</g>' +
            '<path class="fx-ground" d="M330 897 H910"/></g>';
        s += '<g class="fx-panels">' + panelPolys().map(function (p) { return '<polygon class="panel" points="' + p + '"/>'; }).join('') + '</g>';
        s += '<path class="fx-cable-hot" d="M165 422 L165 430 L232 430"/>';
        s += '<path class="fx-cable cable" d="M165 422 L165 430 L232 430"/>';
        var w = ['M232 ' + BUS + ' L885 ' + BUS, 'M' + RISER + ' ' + BUS + ' L' + RISER + ' ' + BUS2 + ' L620 ' + BUS2];
        LOADS.forEach(function (l) {
            w.push('M' + l.x + ' ' + (l.row === 1 ? BUS : BUS2) + ' L' + l.x + ' ' + (l.y - (l.row === 1 ? 50 : 52)));
        });
        s += '<path class="fx-wires wire" d="' + w.join(' ') + '"/>';
        s += '<path class="fx-wz wire" d="' + pts(SRC.zon) + '"/><path class="fx-wa wire" d="' + pts(SRC.accu) + '"/>';
        ['net', 'zon', 'accu'].forEach(function (f) {
            s += '<g class="flow f-' + f + '" data-flow="' + f + '">';
            LOADS.forEach(function (l) { s += '<path data-l="' + l.id + '" d="' + pts(route(SRC[f], l)) + '"/>'; });
            s += '</g>';
        });
        /* zonnestroom naar de batterij (laden) */
        s += '<g class="flow f-zon" data-flow="lad"><path d="' + pts(SRC.zon.concat([[120, BUS], [120, 682]])) + '"/></g>';
        LOADS.forEach(function (l) {
            var half = l.w ? l.w / 2 + 10 : 80;
            s += '<g class="fx-dev" data-id="' + l.id + '" transform="translate(' + l.x + ' ' + l.y + ')"><rect class="fx-hit" x="' + (-half) + '" y="-62" width="' + (2 * half) + '" height="176" rx="16"/><g class="ico">' + ICON[l.id] + '</g></g>';
            s += '<text class="fx-name" data-id="' + l.id + '" x="' + l.x + '" y="' + (l.y + 72) + '" text-anchor="middle">' + esc(l.name) + '</text>';
            if (l.kw) s += '<text class="fx-kw" data-id="' + l.id + '" x="' + l.x + '" y="' + (l.y + 96) + '" text-anchor="middle">' + esc(l.kw) + '</text>';
            /* WACHT: bij de laadpalen midden over de auto's */
            s += pill('wacht-' + l.id, l.x, l.row === 2 ? l.y + 8 : l.y - 66, 'WACHT', 'pill-wait');
        });
        LOADS.forEach(function (l) {
            var type = PROBE[l.id];
            if (!type) return;
            var hw = 32, dx = l.w ? l.w / 2 + 40 + hw : 48 + hw, dy = -34;
            s += '<g class="fx-probe pr-' + type + '" data-id="' + l.id + '" transform="translate(' + (l.x + dx) + ' ' + (l.y + dy) + ')">' +
                '<path class="pr-lead" d="M' + (-hw) + ' 6 Q' + (-hw - 5) + ' 14 ' + (-hw - 12) + ' 10"/><g class="pr-body">' + probeSVG(type) + '</g></g>';
        });
        s += '<g class="fx-mast" transform="translate(165 340)"><g class="ico">' + PYLON + '</g></g>';
        s += '<g class="fx-batt" transform="translate(120 740)"><g class="ico">' + ACCU + '</g></g>';
        s += '<g class="fx-chip"><circle cx="270" cy="396" r="21"/><image href="/images/cases/samba-logo.png" x="253" y="379" width="34" height="34"/><text x="302" y="404">SAMBA.Energy</text></g>';
        s += lines('conn', 120, 190, ['Eén aansluiting', '3 × 80 A'], 'note-net');
        s += '<text class="fx-note note-sun" data-tag="kwp" x="470" y="252" text-anchor="middle">50 kWp</text>';
        s += lines('zonsys', 470, 222, ['Zonnesysteem', '50 kWp'], 'note-sun');
        s += lines('batt-lbl', 120, 838, ['Batterij', '260 kWh'], 'note-batt');
        s += lines('batt-leeg', 120, 838, ['Batterij', 'leeg'], 'note-warn');
        s += lines('batt-vol', 120, 838, ['Batterij', 'vol voor de piek'], 'note-batt');
        s += '<text class="fx-q" data-tag="q-batt" x="196" y="700" text-anchor="middle">?</text>';
        /* pillen bovenaan: buiten fx-root, zodat ze in elke stand op dezelfde hoogte staan */
        var pills = '';
        pills += pill('krap', PX, 188, 'AANSLUITING TE KLEIN?', 'pill-warn pill-big');
        pills += pill('groei', PX, 188, 'VAN HET GAS AF ÉN ELEKTRISCH RIJDEN', 'pill-big');
        pills += pill('inkaart', PX, 195, 'RESULTATEN ENERGIESCAN', 'pill-big');
        pills += pill('eigenzon', PX, 178, 'EIGEN STROOM VAN HET DAK', 'pill-big');
        pills += pill('vangt', PX, 178, 'BATTERIJ VANGT DE PIEKEN OP', 'pill-big');
        pills += pill('leeg', PX, 178, 'ZONDER STURING: BATTERIJ LEEG OP DE PIEK', 'pill-warn pill-big');
        pills += pill('simba', PX, 178, 'MET SAMBA: BATTERIJ VOL OP DE PIEK', 'pill-big');
        pills += pill('limiter', PX, 178, 'GRID LIMITER BEWAAKT 3 × 80 A', 'pill-big');
        s += '<g class="fx-meter"><text class="m-net" x="230" y="1016">UIT HET NET</text><text class="m-sun" x="1010" y="1016" text-anchor="end">EIGEN OPWEK</text>' +
            '<rect class="m-own" x="230" y="1026" width="780" height="26" rx="13"/><rect class="m-fill" x="230" y="1026" width="780" height="26" rx="13"/></g>';
        s += '<g class="fx-gauge"><text class="m-net" x="230" y="1016">AANSLUITING<tspan class="g-safe"> BEWAAKT</tspan></text><text class="g-lbl" x="971" y="1016" text-anchor="middle">GRENS</text>' +
            '<rect class="g-bg" x="230" y="1026" width="780" height="26" rx="13"/><rect class="g-fill" x="230" y="1026" width="780" height="26" rx="13"/>' +
            '<path class="g-limit" d="M971 1020 V1058"/></g>';
        s += '</g>' + pills + '</svg>';
        return s;
    }

    /* ---------- Standen ---------- */
    var BASE = { hall: 1, mast: 1, panels: 1, wires: 1, devs: 1, names: 1, cable: 34, tint: 'net', net: 1, meter: null };
    function S(extra) { var o = {}, k; for (k in BASE) o[k] = BASE[k]; for (k in extra) o[k] = extra[k]; return o; }
    var STURING = { cable: 18, chip: 1, tint: 'zon', net: 0.15, zon: 1, meter: 0.3, tags: ['kwp'] };
    function sturing(extra) { var o = S(STURING), k; for (k in extra) o[k] = extra[k]; return o; }
    var STATES = {
        /* vraagstuk: warmtepomp, airco's en laadpalen pieken tegelijk, de aansluiting zit aan de grens (oranje);
           de batterij is nog een vraag */
        krap: S({ peak: 1, warn: 1, gauge: 1, cable: 14, zon: 0.3, batt: 'ghost', tags: ['krap', 'conn', 'q-batt'], alt: ['krap', 'groei'] }),
        /* energiescan: alles doorgemeten, de batterij is nog niet gekocht */
        meten: S({ kw: 1, net: 0.5, zon: 0.55, tint: 'mix', meter: 0.8, keepCenter: 1, measure: 1, batt: 'ghost', tags: ['inkaart', 'zonsys'], stagger: true }),
        /* de vier adviezen */
        'adv-zon': sturing({ zonW: 12, net: 0.08, meter: 0.15, tags: ['zonsys', 'eigenzon'] }),
        'adv-batt': sturing({ batt: 'solid', lad: 0.7, cable: 18, gauge: 1, safe: 1, meter: null, tags: ['vangt', 'batt-lbl'] }),
        /* advies 3 wisselt: zonder sturing is de batterij leeg als iedereen laadt; met SAMBA vol */
        zonder: S({ peak: 1, warn: 1, gauge: 1, cable: 14, zon: 0.2, batt: 'ghost', tags: ['leeg', 'batt-leeg'] }),
        met: sturing({ batt: 'solid', gauge: 1, safe: 1, meter: null, tags: ['simba', 'batt-vol'] }),
        'adv-flex': sturing({ cable: 22, gauge: 1, meter: null, batt: 'solid', wait: ['laad', 'wp'], tags: ['limiter', 'batt-lbl'] })
    };

    function Plant(root) {
        root.innerHTML = plantSVG();
        var svg = root.querySelector('svg');
        function q(c) { return svg.querySelector(c); }
        function qa(c) { return Array.prototype.slice.call(svg.querySelectorAll(c)); }
        /* pillen op maat van hun tekst; verborgen (inlogscherm) meet alles 0: dan later opnieuw */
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
            root: q('.fx-root'), probes: qa('.fx-probe'),
            hall: q('.fx-hall'), mast: q('.fx-mast'), panels: qa('.fx-panels .panel'),
            cable: q('.fx-cable'), hot: q('.fx-cable-hot'),
            wires: q('.fx-wires'), wz: q('.fx-wz'), wa: q('.fx-wa'), batt: q('.fx-batt'), chip: q('.fx-chip'),
            meter: q('.fx-meter'), mfill: q('.m-fill'), gauge: q('.fx-gauge'),
            flows: { net: q('[data-flow="net"]'), zon: q('[data-flow="zon"]'), accu: q('[data-flow="accu"]'), lad: q('[data-flow="lad"]') },
            tags: qa('[data-tag]'), devs: {}, names: {}, kws: {}, waits: {}, fpath: { net: {}, zon: {}, accu: {} }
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
            op(el.hall, c.hall ? 1 : 0);
            op(el.mast, c.mast ? 1 : 0);
            el.panels.forEach(function (p, i) { op(p, c.panels ? c.panels : 0, stag ? 0.3 + i * 0.05 : 0); });
            var batt = c.batt || null;
            op(el.wires, c.wires ? 1 : 0); op(el.wz, c.panels ? c.panels : 0); op(el.wa, batt ? 0.6 : 0);
            op(el.cable, c.cable ? 1 : 0); el.cable.style.strokeWidth = (c.cable || 34) + 'px';
            el.hot.classList.toggle('is-on', !!c.warn);
            el.hot.classList.toggle('is-warn', !!c.warn); el.cable.classList.toggle('is-warn', !!c.warn);
            el.gauge.classList.toggle('is-warn', !!c.warn);
            svg.classList.toggle('is-peak', !!c.peak);
            svg.classList.toggle('is-measure', !!c.measure);
            el.probes.forEach(function (g, i) {
                var b = g.querySelector('.pr-body'), d = 0.9 + i * 0.25;
                b.style.animationDelay = c.measure ? d + 's, ' + (d + 0.7) + 's' : '';
            });
            /* verticaal centreren: met balk onderin schuift de tekening iets omhoog */
            var bottom = c.keepCenter ? 960 : (c.gauge && c.meter != null) ? 1082 : (c.gauge || c.meter != null) ? 1052 : 960;
            el.root.style.transform = 'translateY(' + Math.round(617 - (134 + bottom) / 2) + 'px)';
            var both = !!c.gauge && c.meter != null;
            el.gauge.classList.toggle('is-top', both); el.meter.classList.toggle('is-low', both);
            el.batt.classList.toggle('is-ghost', batt === 'ghost'); op(el.batt, batt ? 1 : 0);
            op(el.chip, c.chip ? 1 : 0, c.chip ? 0.2 : 0);
            LOADS.forEach(function (l, i) {
                var on = c.devs ? 1 : 0, foc = !c.focus || c.focus.indexOf(l.id) >= 0;
                var flex = l.id !== BASELOAD, waiting = !!(c.wait && c.wait.indexOf(l.id) >= 0);
                var d = stag ? 0.5 + i * 0.15 : 0;
                op(el.devs[l.id], on ? (waiting ? 0.3 : foc ? 1 : 0.28) : 0, waiting ? 0.8 + c.wait.indexOf(l.id) * 1.2 : d);
                var tint = c.tint === 'zon' && !flex ? 'net' : c.tint;
                el.devs[l.id].style.stroke = COL[tint] || COL.mix;
                el.devs[l.id].style.animationDelay = c.peak ? (i * 0.15 - 0.4).toFixed(2) + 's' : '';
                el.devs[l.id].style.animationName = c.peak ? (i % 2 ? 'fxDevPopB' : 'fxDevPopA') : '';
                op(el.names[l.id], c.names ? (foc ? 1 : 0.3) : 0, d + 0.1);
                op(el.kws[l.id], c.kw ? 1 : 0, stag ? d + 0.2 : 0);
                op(el.waits[l.id], waiting ? 1 : 0, waiting ? 0.8 + c.wait.indexOf(l.id) * 1.2 : 0);
                /* stroom per apparaat: uit het net, van de zon, uit de batterij */
                var netO = c.net == null ? 0 : c.net, zonO = c.zon || 0;
                if (c.tint === 'zon' && !flex) { netO = 1; zonO = 0.25; }
                if (waiting) { netO = 0; zonO = 0; }
                op(el.fpath.net[l.id], c.devs ? netO : 0, d);
                op(el.fpath.zon[l.id], c.devs ? zonO : 0, d);
                op(el.fpath.accu[l.id], batt === 'solid' && c.devs && !waiting ? 0.55 : 0, d);
            });
            el.flows.net.style.strokeWidth = (c.netW || 9) + 'px';
            el.flows.zon.style.strokeWidth = (c.zonW || 9) + 'px';
            op(el.flows.lad.querySelector('path'), c.lad || 0);
            op(el.meter, c.meter == null ? 0 : 1);
            if (c.meter != null) el.mfill.style.transform = 'scaleX(' + c.meter + ')';
            op(el.gauge, c.gauge ? 1 : 0);
            el.gauge.classList.toggle('is-on', !!c.gauge);
            el.gauge.classList.toggle('is-safe', !!c.safe);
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

    /* ---------- Wisselende standen ---------- */
    var HOLD = { zonder: 5500, met: 6500 };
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

    /* ---------- Opbouwen als het beeld in beeld komt ---------- */
    function mountAll() {
        var els = Array.prototype.slice.call(document.querySelectorAll('.plant'));
        if (!els.length) return;
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        els.forEach(function (el) { el._plant = new Plant(el); el.classList.add('is-off'); });
        function show(el) { el._plant.set(el.getAttribute('data-state')); }
        if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.remove('is-off'); show(el); }); return; }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                var el = e.target;
                el.classList.toggle('is-off', !e.isIntersecting);
                if (e.isIntersecting && !el._shown) { el._shown = true; show(el); }
            });
        }, { threshold: 0.35 });
        els.forEach(function (el) { io.observe(el); });
    }

    window.SambaPlant = { Plant: Plant, STATES: STATES, cycle: cycle, mountAll: mountAll };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAll);
    else mountAll();
})();
