/* ========================================
   Fabrieksillustratie Oedipus (gedeeld door optie A en B)
   - <div class="factory" data-state="..."> krijgt de SVG
   - <div class="price-chart" data-rule="..."> krijgt de prijsgrafiek
   Standen: wie, probleem, meten, totaal, impl-hlt, impl-chiller,
            impl-comp, impl-trucks, impl-cold, limiet
   Alleen getallen die Leon noemt plus het vermogen per apparaat.
   ======================================== */
(function () {
    var SVG_FACTORY = [
        '<svg class="f-svg" viewBox="0 0 1200 700" role="img" aria-label="Illustratie van de brouwerij van Oedipus met zonnepanelen, netaansluiting en de slim gestuurde apparaten">',
        '<defs>',
        '  <pattern id="fPanel" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#1E3A8A"/><path d="M0 0H14M0 0V10" stroke="#5B7BD5" stroke-width="1"/></pattern>',
        '</defs>',
        /* lucht en grond */
        '<rect x="0" y="0" width="1200" height="700" fill="#FBFBFB"/>',
        '<rect x="0" y="600" width="1200" height="100" fill="#EDE9E4"/>',
        /* zon */
        '<g class="f-sun"><g class="f-sun-rays" stroke="#F3E62F" stroke-width="6" stroke-linecap="round">',
        '  <path d="M1090 22V4M1090 176V158M1022 90H1004M1176 90H1158M1042 42L1029 29M1151 151L1138 138M1138 42L1151 29M1029 151L1042 138"/></g>',
        '  <circle cx="1090" cy="90" r="44" fill="#F3E62F"/></g>',
        /* stroom van de zon naar de panelen */
        '<g class="f-flow f-flow-sun"><path d="M1050 120 C 900 150 760 170 640 196" /><path d="M1060 132 C 980 170 900 186 820 200"/><path d="M1040 108 C 820 130 560 160 420 196"/></g>',
        /* netaansluiting */
        '<g class="f-grid">',
        '  <path d="M80 600V150M48 168H112M56 186H104" stroke="#5C5C5C" stroke-width="6" stroke-linecap="round"/>',
        '  <circle cx="52" cy="160" r="5" fill="#5C5C5C"/><circle cx="108" cy="160" r="5" fill="#5C5C5C"/>',
        '  <path class="f-cable" d="M108 168 C 150 230 170 300 196 372"/>',
        '  <path class="f-flow f-flow-grid" d="M108 168 C 150 230 170 300 196 372"/>',
        '  <rect x="180" y="356" width="34" height="48" rx="4" fill="#212121"/><rect x="186" y="364" width="22" height="8" rx="2" fill="#EEFF41"/>',
        '</g>',
        /* gebouw */
        '<g class="f-building">',
        '  <rect x="200" y="240" width="820" height="360" fill="#FFFFFF" stroke="#212121" stroke-width="3"/>',
        '  <g class="f-facade"><rect x="200" y="240" width="820" height="22" fill="#8B5CF6"/>',
        '    <path d="M200 262 C 240 240 280 262 320 246 S 400 262 440 246 S 520 262 560 246 S 640 262 680 246 S 760 262 800 246 S 880 262 920 246 S 1000 262 1020 250 V262Z" fill="#EC4899"/>',
        '    <path d="M200 262 C 260 252 300 262 360 254 S 480 262 540 254 S 660 262 720 254 S 840 262 900 254 S 980 262 1020 256 V262Z" fill="#F3E62F"/></g>',
        '  <path d="M200 600H1020" stroke="#212121" stroke-width="3"/>',
        '  <path class="f-bus" d="M214 380H1000"/>',
        '</g>',
        /* zonnepanelen op het dak */
        '<g class="f-solar">',
        '  <path d="M232 238 L262 206 H362 L332 238Z M352 238 L382 206 H482 L452 238Z M472 238 L502 206 H602 L572 238Z M592 238 L622 206 H722 L692 238Z M712 238 L742 206 H842 L812 238Z" fill="url(#fPanel)" stroke="#212121" stroke-width="2"/>',
        '</g>',
        /* apparaten: elk met oplicht-vlak (.f-hl), tag (.f-tag) en regel (.f-rule) */
        /* boilervaten (hot liquor tanks) */
        '<g class="f-dev" data-dev="hlt">',
        '  <rect class="f-hl" x="244" y="420" width="132" height="190" rx="14"/>',
        '  <rect x="256" y="440" width="50" height="150" rx="22" fill="#D9DDE2" stroke="#212121" stroke-width="2.5"/>',
        '  <rect x="316" y="456" width="48" height="134" rx="22" fill="#D9DDE2" stroke="#212121" stroke-width="2.5"/>',
        '  <path class="f-heat" d="M270 470 q6 -10 0 -20 M282 470 q6 -10 0 -20 M330 486 q6 -10 0 -20 M342 486 q6 -10 0 -20" stroke="#E04B1E" stroke-width="3" fill="none" stroke-linecap="round"/>',
        '  <path class="f-drop" d="M281 380V440M340 380V456"/>',
        '</g>',
        /* gistingstanks (decor, niet gestuurd) */
        '<g class="f-decor" fill="#E3E6EA" stroke="#9AA1A9" stroke-width="2">',
        '  <path d="M398 420h56v120l-28 40l-28 -40z"/><path d="M466 420h56v120l-28 40l-28 -40z"/>',
        '</g>',
        /* aircompressor */
        '<g class="f-dev" data-dev="comp">',
        '  <rect class="f-hl" x="540" y="470" width="84" height="140" rx="14"/>',
        '  <rect x="552" y="484" width="36" height="106" rx="16" fill="#2563EB" stroke="#212121" stroke-width="2.5"/>',
        '  <rect x="592" y="548" width="24" height="42" rx="3" fill="#C7CDD4" stroke="#212121" stroke-width="2"/>',
        '  <circle cx="570" cy="506" r="7" fill="#FBFBFB" stroke="#212121" stroke-width="2"/>',
        '  <path class="f-drop" d="M570 380V484"/>',
        '</g>',
        /* koelcellen */
        '<g class="f-dev" data-dev="cold">',
        '  <rect class="f-hl" x="636" y="452" width="132" height="158" rx="14"/>',
        '  <rect x="648" y="466" width="108" height="124" rx="6" fill="#DCEBFB" stroke="#212121" stroke-width="2.5"/>',
        '  <rect x="690" y="500" width="30" height="90" rx="3" fill="#BFD8F6" stroke="#212121" stroke-width="2"/>',
        '  <g stroke="#2563EB" stroke-width="3" stroke-linecap="round"><path d="M674 478v24M662 490h24M665 481l18 18M683 481l-18 18"/></g>',
        '  <path class="f-drop" d="M702 380V466"/>',
        '</g>',
        /* heftrucks en laders */
        '<g class="f-dev" data-dev="trucks">',
        '  <rect class="f-hl" x="780" y="468" width="112" height="142" rx="14"/>',
        '  <rect x="792" y="510" width="26" height="54" rx="4" fill="#212121"/><rect x="797" y="518" width="16" height="10" rx="2" fill="#22C55E"/>',
        '  <path d="M818 540 C 830 540 834 552 842 552" stroke="#212121" stroke-width="3" fill="none"/>',
        '  <path d="M840 528h30v44h-30z" fill="#F59E0B" stroke="#212121" stroke-width="2.5"/><path d="M846 528v-26h18v26" fill="none" stroke="#212121" stroke-width="2.5"/>',
        '  <path d="M870 516v62M870 578h16" stroke="#212121" stroke-width="3"/>',
        '  <circle cx="848" cy="582" r="8" fill="#212121"/><circle cx="866" cy="582" r="8" fill="#212121"/>',
        '  <path class="f-drop" d="M805 380V510"/>',
        '</g>',
        /* proceskoeling: chiller op het dak */
        '<g class="f-dev" data-dev="chiller">',
        '  <rect class="f-hl" x="878" y="150" width="124" height="100" rx="14"/>',
        '  <rect x="890" y="166" width="100" height="72" rx="6" fill="#FFFFFF" stroke="#212121" stroke-width="2.5"/>',
        '  <g class="f-fans" fill="none" stroke="#212121" stroke-width="2"><circle cx="918" cy="198" r="17"/><circle cx="962" cy="198" r="17"/>',
        '    <path class="f-fan" d="M918 181v34M901 198h34"/><path class="f-fan" d="M962 181v34M945 198h34"/></g>',
        '  <path class="f-drop" d="M940 238V380"/>',
        '</g>',
        /* bar / taproom met bier */
        '<g class="f-barroom">',
        '  <rect x="908" y="540" width="98" height="60" rx="4" fill="#EC4899" stroke="#212121" stroke-width="2.5"/>',
        '  <path d="M908 556 C 930 548 950 562 970 552 S 996 560 1006 552" stroke="#8B5CF6" stroke-width="6" fill="none"/>',
        '  <path d="M930 540v-26h8v26M956 540v-26h8v26" stroke="#212121" stroke-width="3"/>',
        '  <text class="f-beer" x="957" y="500" text-anchor="middle">🍺</text>',
        '</g>',
        /* SAMBA mini-pc */
        '<g class="f-samba">',
        '  <rect x="226" y="290" width="40" height="40" rx="6" fill="#FFFFFF" stroke="#212121" stroke-width="2.5"/>',
        '  <circle cx="246" cy="310" r="12" fill="#F3E62F"/><path d="M240 300 C 252 304 238 316 252 320" stroke="#FFFFFF" stroke-width="4" fill="none"/>',
        '</g>',
        /* stuurlijnen van SAMBA naar de apparaten */
        '<g class="f-control">',
        '  <path data-dev="hlt" d="M266 310 C 290 320 300 380 300 430"/>',
        '  <path data-dev="comp" d="M266 310 C 400 300 560 330 570 480"/>',
        '  <path data-dev="cold" d="M266 310 C 450 296 690 320 702 460"/>',
        '  <path data-dev="trucks" d="M266 310 C 480 290 800 316 806 506"/>',
        '  <path data-dev="chiller" d="M266 310 C 500 280 900 290 940 240"/>',
        '</g>',
        /* batterij: advies voor later */
        '<g class="f-battery">',
        '  <rect x="1046" y="500" width="84" height="100" rx="10" fill="none" stroke="#085E34" stroke-width="3" stroke-dasharray="8 7"/>',
        '  <path d="M1094 520 L1078 552 H1092 L1084 582 L1104 546 H1090 Z" fill="#085E34"/>',
        '</g>',
        /* piek bij de aansluiting */
        '<g class="f-peak"><circle class="f-peak-ring" cx="197" cy="380" r="26"/><circle cx="197" cy="380" r="9" fill="#EF4444"/></g>',
        '</svg>'
    ].join('');

    /* HTML-labels over de SVG (makkelijker leesbaar en vertaalbaar) */
    var TAGS = [
        /* [klasse, links%, boven%, tekst] */
        ['tag-solar', 42, 22, '<b>Zonnepanelen</b><span>50 kWp</span>'],
        ['tag-conn', 2, 60, '<b>Aansluiting</b><span>3 × 210 A</span><em>eerst 2 × 3 × 80 A</em>'],
        ['tag-peak', 4, 45, '<b>Spits aan het eind van de dag</b>'],
        ['tag-dev tag-hlt', 20, 85, '<b>Boilervaten</b><span>2 × 14 kW + 14 kW</span>'],
        ['tag-dev tag-comp', 41, 85, '<b>Compressor</b><span>5–9 kW</span>'],
        ['tag-dev tag-cold', 54, 59, '<b>Koelcellen</b><span>3–4 kW</span>'],
        ['tag-dev tag-trucks', 64, 85, '<b>Heftruckladers</b><span>25 kW</span>'],
        ['tag-dev tag-chiller', 74, 6, '<b>Proceskoeling</b><span>62 kW</span>'],
        ['tag-battery', 86, 64, '<b>Batterij</b><span>advies: later</span>'],
        ['tag-total', 34, 51, '<b>Flexibel vermogen</b><span>45 tot 71 kW</span>'],
        ['tag-bar', 74, 62, '<b>Oedipus Brewing</b><span>Amsterdam-Noord</span>'],
        ['rule rule-hlt', 20, 52, '<b>Slim plannen</b><span>vooral in het weekend, op zon</span>'],
        ['rule rule-chiller', 64, 37, '<b>Delta T 1 of 2 graden</b><span>koelen als stroom goedkoop is</span>'],
        ['rule rule-comp', 38, 52, '<b>Alleen op zon</b><span>stikstof vullen als de zon schijnt</span>'],
        ['rule rule-trucks', 60, 52, '<b>Goedkoopste interval aan</b><span>laden op het voordeligste moment</span>'],
        ['rule rule-cold', 50, 52, '<b>Duurste interval uit</b><span>even uit in de duurste uren</span>'],
        ['rule rule-limiet', 4, 45, '<b>Grid limiter</b><span>eerst uit wat kan wachten</span>']
    ];

    function buildFactory(el) {
        var tags = TAGS.map(function (t) {
            return '<div class="f-tag ' + t[0] + '" style="left:' + t[1] + '%;top:' + t[2] + '%">' + t[3] + '</div>';
        }).join('');
        el.innerHTML = '<div class="f-wrap">' + SVG_FACTORY + tags + '</div>';
    }

    /* Illustratieve dagprijs (geen getallen op de pagina; alleen de vorm) */
    var DAY = [22, 21, 20, 20, 21, 24, 29, 31, 27, 20, 14, 10, 8, 7, 9, 13, 20, 28, 34, 33, 29, 26, 24, 23];

    function buildChart(el) {
        var max = Math.max.apply(null, DAY);
        var sorted = DAY.slice().sort(function (a, b) { return a - b; });
        var cheap = sorted[3], dear = sorted[DAY.length - 4];
        var bars = DAY.map(function (v, i) {
            var h = Math.round(v / max * 110), x = 20 + i * 23, y = 140 - h;
            var cls = 'c-bar';
            if (v <= cheap) cls += ' c-cheap';
            if (v >= dear) cls += ' c-dear';
            if (i >= 10 && i <= 15) cls += ' c-sun';
            return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="17" height="' + h + '" rx="3"/>';
        }).join('');
        var week = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'].map(function (d, i) {
            var x = 20 + i * 79;
            return '<g class="c-day' + (i >= 5 ? ' c-weekend' : '') + '"><rect x="' + x + '" y="30" width="71" height="110" rx="8"/>' +
                '<text x="' + (x + 35) + '" y="160" text-anchor="middle">' + d + '</text></g>';
        }).join('');
        el.innerHTML =
            '<div class="c-head"><span class="c-title">Stroomprijs op een dag</span><span class="c-legend"></span></div>' +
            '<svg class="c-svg" viewBox="0 0 580 170" role="img" aria-label="Illustratie van een stroomprijs die over de dag schommelt">' +
            '<g class="c-daybars">' + bars + '</g>' +
            '<g class="c-week">' + week + '</g>' +
            '<path class="c-temp" d="M20 70 C 80 60 120 90 180 84 S 300 50 360 60 S 470 92 560 80"/>' +
            '<g class="c-axis"><text x="40" y="162">nacht</text><text x="170" y="162">ochtend</text><text x="320" y="162">middag</text><text x="470" y="162">avond</text></g>' +
            '</svg>' +
            '<div class="c-note">Illustratie</div>';
    }

    var LEGENDS = {
        sun: 'Draait als de zon schijnt',
        cheap: 'Aan in de goedkoopste uren',
        dear: 'Uit in de duurste uren',
        week: 'Gepland in het weekend, op zon',
        temp: 'Delta T 1 of 2 graden: koeler als stroom goedkoop is'
    };

    window.SambaFactory = {
        init: function (root) {
            (root || document).querySelectorAll('.factory').forEach(buildFactory);
            (root || document).querySelectorAll('.price-chart').forEach(function (c) {
                buildChart(c);
                window.SambaFactory.setRule(c, c.getAttribute('data-rule') || 'sun');
            });
        },
        setState: function (el, state) { if (el) el.setAttribute('data-state', state); },
        setRule: function (el, rule) {
            if (!el) return;
            el.setAttribute('data-rule', rule);
            var lg = el.querySelector('.c-legend');
            if (lg) lg.textContent = LEGENDS[rule] || '';
            var t = el.querySelector('.c-title');
            if (t) t.textContent = rule === 'week' ? 'Een week' : rule === 'temp' ? 'Temperatuur en stroomprijs' : 'Stroomprijs op een dag';
        }
    };
})();
