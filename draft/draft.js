/* ========================================
   DRAFT: nieuwe sectienamen + ONZE KLANTEN
   Loaded after /script.js, before DOMContentLoaded, so the init code in
   script.js picks these labels up. Move into the translations object in
   script.js when the draft goes live.
   ---------------------------------------- */
(function () {
    if (typeof translations === 'undefined') return;

    Object.assign(translations.nl, {
        'marquee': 'SLIM ASSET MANAGEMENT & BEDRIJFSAUTOMATISERING',
        'request.subtitle.short': 'Vraag hieronder een energiescan aan en ontvang direct een voorbeeldrapport in je mailbox. Liever eerst ons platform zien? Plan een demo.',
        'nav.problem': 'PROBLEEM',
        'nav.smart': 'PRODUCT',
        'nav.flexible': 'WERKING',
        'nav.assets': 'JOUW ASSETS',
        'nav.success': 'ONZE KLANTEN',
        'footer.problem': 'PROBLEEM',
        'footer.smart': 'PRODUCT',
        'footer.flexible': 'WERKING',
        'footer.assets': 'JOUW ASSETS',
        'footer.success': 'ONZE KLANTEN',

        'cases.title': 'Wat het oplevert in de praktijk',
        'cases.subtitle': 'Bekijk hoe bedrijven onze slimme aansturing al gebruiken met meetbaar resultaat',
        'cases.more': 'Lees het verhaal',
        'cases.photo': 'Foto volgt',
        'cases.flip': 'MICROGRID',
        'cases.back': 'TERUG',
        'cases.backTitle': 'ZO LOOPT HET BIJ',
        'cases.c1.type': 'Brouwerij',
        'cases.c1.sector': 'Food',
        'cases.c1.result': 'lagere energiekosten',
        'cases.todo': 'Verhaal volgt',
        'cases.c2.type': 'Installatiesamenwerking',
        'cases.c2.sector': 'Kantoor',
        'cases.c2.result': 'limiet, en blijf toch groeien',
        'cases.c3.name': 'Boerderij',
        'cases.c3.sector': 'Agri',
        'cases.c3.result': 'limiet, en toch blijven groeien'
    });

    Object.assign(translations.en, {
        'nav.problem': 'PROBLEM',
        'nav.smart': 'PRODUCT',
        'nav.flexible': 'HOW IT WORKS',
        'nav.assets': 'YOUR ASSETS',
        'nav.success': 'OUR CLIENTS',
        'footer.problem': 'PROBLEM',
        'footer.smart': 'PRODUCT',
        'footer.flexible': 'HOW IT WORKS',
        'footer.assets': 'YOUR ASSETS',
        'footer.success': 'OUR CLIENTS',

        'cases.title': 'What it delivers in practice',
        'request.subtitle.short': 'Request an energy scan below and receive a sample report directly in your inbox. Prefer to see our platform first? Plan a demo.',
        'cases.subtitle': 'See how companies already use our smart control with measurable results',
        'cases.more': 'Read the story',
        'cases.photo': 'Photo to follow',
        'cases.flip': 'MICROGRID',
        'cases.back': 'BACK',
        'cases.backTitle': 'HOW IT RUNS AT',
        'cases.c1.type': 'Brewery',
        'cases.c1.sector': 'Food',
        'cases.c1.result': 'lower energy costs',
        'cases.todo': 'Story coming soon',
        'cases.c2.type': 'Installation partnership',
        'cases.c2.sector': 'Office',
        'cases.c2.result': 'limit, and still keep growing',
        'cases.c3.name': 'Farm',
        'cases.c3.sector': 'Agri',
        'cases.c3.result': 'limit, and still keep growing'
    });

    document.addEventListener('DOMContentLoaded', function () {
        // Film achter JOUW ASSETS: script.js zet assets-video's op 0,2x; deze film op 0,5x
        var film = document.querySelector('#assets .assets-film');
        if (film) {
            film.addEventListener('play', function () { film.playbackRate = 0.5; });
            // Elke keer dat je bij JOUW ASSETS komt, begint de film bij de mini-pc (begin van de loop)
            var assets = document.getElementById('assets');
            if (assets && 'IntersectionObserver' in window) {
                var inView = false;
                new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting && !inView) {
                            inView = true;
                            try { film.currentTime = 0; } catch (e) { /* nog niet geladen: begint vanzelf bij 0 */ }
                            var p = film.play();
                            if (p && p.catch) p.catch(function () {});
                        } else if (!entry.isIntersecting) {
                            inView = false;
                        }
                    });
                }, { threshold: 0.3 }).observe(assets);
            }
        }

        // ONZE KLANTEN: achtergrondlijnen als video. Het verhaal (intro) speelt één keer
        // zodra de sectie in beeld komt; daarna naadloos de loop in de eindstand.
        var section = document.getElementById('success');
        var intro = section && section.querySelector('.cases-bg-intro');
        var loop = section && section.querySelector('.cases-bg-loop');
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function showLoop(play) {
            if (!loop) return;
            loop.classList.add('is-on');
            if (intro) intro.classList.remove('is-on');
            if (play) { var p = loop.play(); if (p && p.catch) p.catch(function () {}); }
        }
        var lite = (navigator.connection && navigator.connection.saveData) || (window.matchMedia && window.matchMedia('(max-width: 820px)').matches);
        if (lite) reduce = true;
        if (intro && loop) {
            if (reduce) {
                showLoop(false); // stilstaand beeld van de eindstand
            } else {
                intro.addEventListener('ended', function () { showLoop(true); });
                intro.addEventListener('play', function () { loop.preload = 'auto'; loop.load(); });
            }
        }
        if (section && 'IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        section.classList.add('is-live');
                        if (intro && !reduce) { var p = intro.play(); if (p && p.catch) p.catch(function () { showLoop(true); }); }
                        io.disconnect();
                    }
                });
            }, { threshold: 0.25 });
            io.observe(section);
        } else if (section) {
            section.classList.add('is-live');
            showLoop(!reduce);
        }

        // Hoofdlijnen ONZE KLANTEN. Gemeten op de echte posities (zonder de scroll-reveal-
        // verschuiving), opnieuw getekend als de sectie van maat verandert.
        // Beneden: SAMBA -> drie kaarten. Boven: het spiegelbeeld, net (links, met een mast
        // ernaast) en zon (rechts) komen van boven en lopen om de titel heen; accu links.
        // Kaart onder de muis: die lijn licht op, zon en accu worden dikker, het net dunner.
        var lines = section && section.querySelector('.cases-lines');
        if (lines) {
            var NS = 'http://www.w3.org/2000/svg';
            var hubEl = section.querySelector('.cases-hub');
            var headEl = section.querySelector('.cases-header');
            var cardEls = section.querySelectorAll('.case-card');
            var docPos = function (el) {
                var x = 0, y = 0;
                for (var e = el; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
                return { x: x, y: y };
            };
            var box = function (el) {
                var a = docPos(el), b = docPos(section);
                return { x: a.x - b.x, y: a.y - b.y, w: el.offsetWidth, h: el.offsetHeight };
            };
            var r1 = function (v) { return Math.round(v * 10) / 10; };
            var flow = function (d, base, baseOp, dash, dashOp, extra) {
                return '<g class="cl-flow"' + (extra || '') + '>' +
                    '<path class="cl-base" d="' + d + '" style="stroke:' + base + ';stroke-opacity:' + baseOp + '"/>' +
                    '<path class="cl-dash" d="' + d + '" style="stroke:' + dash + ';stroke-opacity:' + dashOp + '"/></g>';
            };
            var node = function (x, y, r, col, ring, t, d, extra) {
                return '<g class="cl-node"' + (extra || '') + '><circle class="cl-halo" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + (r * 3) + '" fill="url(#clGlow' + col.slice(1) + ')" style="--t:' + t + 's;--d:' + d + 's"/>' +
                    '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + col + '" fill-opacity="0.9"' + (ring ? ' stroke="' + ring + '" stroke-width="1.5"' : '') + '/></g>';
            };
            // de zon: kern met stralen (draaien langzaam); de lijn begint onder de stralen
            var SUN_R = 18;
            var sun = function (x, y) {
                var rays = '';
                for (var k = 0; k < 12; k++) {
                    var a = k * Math.PI / 6, c = Math.cos(a), sn = Math.sin(a);
                    rays += 'M' + r1(x + c * (SUN_R + 6)) + ',' + r1(y + sn * (SUN_R + 6)) + ' L' + r1(x + c * (SUN_R + 15)) + ',' + r1(y + sn * (SUN_R + 15)) + ' ';
                }
                return '<g class="cl-node cl-sun"><g class="cl-rays" style="transform-origin:' + r1(x) + 'px ' + r1(y) + 'px"><path d="' + rays + '" style="fill:none;stroke:#F3E62F;stroke-width:5;stroke-linecap:round"/></g>' +
                    '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + SUN_R + '" fill="#F3E62F" stroke="#C9B800" stroke-width="2"/></g>';
            };
            // de batterij: rechtop, pool boven, drie cellen onder elkaar
            var BATT_W = 15;
            var battery = function (x, y) {
                return '<g class="cl-node cl-batt" transform="translate(' + r1(x) + ' ' + r1(y) + ')">' +
                    '<rect x="-5" y="-31" width="10" height="7" rx="2" fill="#085E34"/>' +
                    '<rect x="-' + BATT_W + '" y="-26" width="' + 2 * BATT_W + '" height="52" rx="6" fill="#085E34"/>' +
                    '<rect x="-9" y="-20" width="18" height="11" rx="2" fill="#6FD3A0"/><rect x="-9" y="-5.5" width="18" height="11" rx="2" fill="#6FD3A0"/><rect x="-9" y="9" width="18" height="11" rx="2" fill="#6FD3A0"/></g>';
            };
            // de netmast: vakwerk in netblauw, naast de netlijn (zelfde vorm als in het fabriekje)
            var pylon = function (x, y) {
                return '<g class="cl-node cl-mast" transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(0.36)">' +
                    '<g style="fill:none;stroke:#0066FF;stroke-width:7;stroke-linejoin:round;stroke-linecap:round">' +
                    '<path d="M-26 80 L-8 -82 H8 L26 80"/><path d="M-42 -58 H42 M-32 -26 H32"/>' +
                    '<path d="M-42 -58 V-46 M42 -58 V-46 M-32 -26 V-14 M32 -26 V-14"/>' +
                    '<path d="M-22 46 L17 8 M22 46 L-17 8 M-15 -6 L11 -40 M15 -6 L-11 -40"/></g></g>';
            };
            var glowDef = function (col) {
                return '<radialGradient id="clGlow' + col.slice(1) + '"><stop offset="0" stop-color="' + col + '" stop-opacity="0.55"/>' +
                    '<stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient>';
            };
            var drawLines = function () {
                if (!hubEl || !headEl || cardEls.length < 3 || !hubEl.offsetWidth) { lines.innerHTML = ''; return; }
                var W = section.clientWidth, H = section.clientHeight;
                var hd = box(headEl);
                // De hub staat met translate(-50%,-50%); die zit niet in offsetLeft, wel in de rect.
                // (De hub staat niet in een scroll-reveal, dus de rect is hier betrouwbaar.)
                var hr = hubEl.getBoundingClientRect(), sr = section.getBoundingClientRect();
                var hx = hr.left - sr.left + hr.width / 2, hy = hr.top - sr.top + hr.height / 2;
                var cards = Array.prototype.map.call(cardEls, function (c) { var b = box(c); return { x: b.x + b.w / 2, y: b.y, l: b.x }; });
                var D = cards[0].y - hy;                       // SAMBA -> bovenkant kaart
                var down = function (cx) {                     // SAMBA naar een kaart
                    return 'M' + r1(hx) + ',' + r1(hy) + ' C' + r1(hx) + ',' + r1(hy + 0.62 * D) + ' ' + r1(cx) + ',' + r1(hy + 0.38 * D) + ' ' + r1(cx) + ',' + r1(hy + D);
                };
                var up = function (cx, top) {                  // spiegelbeeld: van boven naar SAMBA
                    return 'M' + r1(cx) + ',' + r1(top) + ' L' + r1(cx) + ',' + r1(hy - D) + ' C' + r1(cx) + ',' + r1(hy - 0.38 * D) + ' ' + r1(hx) + ',' + r1(hy - 0.62 * D) + ' ' + r1(hx) + ',' + r1(hy);
                };
                // Telefoon en tablet (kaarten als carrousel): het microgrid in het klein. Net (met mast)
                // en accu komen van links, de zon van rechts, en lopen het SAMBA-kastje in; van daaruit
                // loopt de gele lijn (CSS) naar de kaart in beeld.
                if (window.matchMedia && window.matchMedia('(max-width: 1024px)').matches) {
                    var sx = W - 42, sy = hy - 30, ax2 = 32, ay = hy + 22;
                    var lx = Math.max(ax2 + BATT_W + 24, hx - 112), rx = Math.min(sx - 44, hx + 112);
                    var inL = function (y0, y1) {          // van links horizontaal, met een bocht het kastje in
                        return ' L' + r1(lx) + ',' + r1(y0) + ' C' + r1(hx - 72) + ',' + r1(y0) + ' ' + r1(hx - 78) + ',' + r1(y1) + ' ' + r1(hx - 38) + ',' + r1(y1);
                    };
                    lines.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
                    lines.innerHTML =
                        '<defs>' + glowDef('#F3E62F') + glowDef('#085E34') + '</defs>' +
                        '<g class="cl-main cl-mobile">' +
                        flow('M-10,' + r1(hy - 46) + inL(hy - 46, hy - 12), '#0066FF', 0.3, '#0066FF', 0.9, ' data-src="net"') +
                        pylon(30, hy - 32) +
                        flow('M' + r1(ax2 + BATT_W + 10) + ',' + r1(ay) + inL(ay, hy + 12), '#085E34', 0.3, '#085E34', 0.85, ' data-src="accu"') +
                        flow('M' + r1(sx - 40) + ',' + r1(sy) + ' L' + r1(rx) + ',' + r1(sy) + ' C' + r1(hx + 72) + ',' + r1(sy) + ' ' + r1(hx + 78) + ',' + r1(hy) + ' ' + r1(hx + 38) + ',' + r1(hy), '#F3E62F', 0.6, '#C9B800', 0.95, ' data-src="zon"') +
                        sun(sx, sy) +
                        battery(ax2, ay) +
                        '</g>';
                    return;
                }
                var xl = cards[0].x, xr = cards[2].x;
                var sunY = Math.max(40, hd.y - 22);           // zon net boven de titel
                var ax = cards[0].l + 26;                      // accu links op SAMBA-hoogte
                lines.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
                lines.innerHTML =
                    '<defs>' + glowDef('#F3E62F') + glowDef('#085E34') +
                    '</defs>' +
                    '<g class="cl-main">' +
                    /* net: van boven, buiten beeld, zwaait mee in SAMBA; de mast staat ernaast */
                    '<g class="cl-sway" style="transform-origin:' + r1(hx) + 'px ' + r1(hy) + 'px">' +
                    flow(up(xl, -20), '#0066FF', 0.3, '#0066FF', 0.9, ' data-src="net"') +
                    pylon(xl - 44, sunY + 2) + '</g>' +
                    /* zon: grote knoop bovenaan; de lijn begint onder de stralen, ook als hij dik is */
                    flow(up(xr, sunY + SUN_R + 26), '#F3E62F', 0.6, '#C9B800', 0.95, ' data-src="zon"') +
                    /* accu */
                    flow('M' + r1(ax + BATT_W + 12) + ',' + r1(hy) + ' L' + r1(hx) + ',' + r1(hy), '#085E34', 0.3, '#085E34', 0.85, ' data-src="accu"') +
                    /* SAMBA naar de klanten */
                    cards.map(function (c, i) { return flow(down(c.x), '#F3E62F', 0.6, '#C9B800', 0.95, ' data-card="' + i + '"'); }).join('') +
                    sun(xr, sunY) +
                    battery(ax, hy) +
                    cards.map(function (c, i) { return node(c.x, c.y - 2, 6, '#F3E62F', '#C9B800', 2.2, -0.7 * i, ' data-card="' + i + '"'); }).join('') +
                    '</g>';
                applyHot();
            };
            // Kaart onder de muis (of met focus): de lijn ernaartoe naar 80% dekking,
            // zon en accu dikker, net dunner (via .has-hot op de groep)
            var hot = -1;
            var applyHot = function () {
                var main = lines.querySelector('.cl-main');
                if (main) main.classList.toggle('has-hot', hot >= 0);
                Array.prototype.forEach.call(lines.querySelectorAll('[data-card]'), function (g) {
                    g.classList.toggle('is-hot', +g.getAttribute('data-card') === hot);
                });
            };
            Array.prototype.forEach.call(cardEls, function (c, i) {
                c.addEventListener('mouseenter', function () { hot = i; applyHot(); });
                c.addEventListener('mouseleave', function () { hot = -1; applyHot(); });
                c.addEventListener('focusin', function () { hot = i; applyHot(); });
                c.addEventListener('focusout', function () { hot = -1; applyHot(); });
            });
            var queued = false;
            var redraw = function () {
                if (queued) return;
                queued = true;
                requestAnimationFrame(function () { queued = false; drawLines(); });
            };
            drawLines();
            window.addEventListener('load', redraw);
            if ('ResizeObserver' in window) {
                var ro = new ResizeObserver(redraw);
                ro.observe(section);
                if (headEl) ro.observe(headEl);
            } else {
                window.addEventListener('resize', redraw);
            }
        }

        // Klantverhalen als carrousel (als ze niet naast elkaar passen): pijlen links en rechts
        var cgrid = document.querySelector('.cases-carousel .cases-grid');
        if (cgrid) {
            var cprev = document.querySelector('.cases-carousel .car-prev'), cnext = document.querySelector('.cases-carousel .car-next');
            var step = function () {
                var c = cgrid.querySelector('.case-card');
                return c ? c.offsetWidth + (parseFloat(getComputedStyle(cgrid).columnGap) || 20) : cgrid.clientWidth;
            };
            var upd = function () {
                var max = cgrid.scrollWidth - cgrid.clientWidth - 2;
                cprev.disabled = cgrid.scrollLeft <= 2;
                cnext.disabled = cgrid.scrollLeft >= max;
            };
            cprev.addEventListener('click', function () { cgrid.scrollBy({ left: -step(), behavior: 'smooth' }); });
            cnext.addEventListener('click', function () { cgrid.scrollBy({ left: step(), behavior: 'smooth' }); });
            cgrid.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
            window.addEventListener('resize', upd);
            upd();
        }

        // JOUW ASSETS: pijlen links en rechts van de lopende carrousel. script.js beweegt de
        // carrousel zelf; we geven hem een korte, vloeiende sleepbeweging van precies een kaart.
        var acar = document.getElementById('assetsCarousel');
        var ashell = document.querySelector('.assets-carousel-shell');
        if (acar && ashell) {
            var awrap = acar.parentElement, busy = false;
            var slide = function (dir) {
                if (busy) return;
                busy = true;
                var card = acar.querySelector('.asset-card');
                var dist = (card ? card.offsetWidth : 390) + (parseFloat(getComputedStyle(acar).columnGap) || 24);
                var x0 = window.innerWidth / 2, t0 = performance.now(), dur = 520;
                awrap.dispatchEvent(new MouseEvent('mousedown', { clientX: x0, bubbles: true, cancelable: true }));
                var stepFrame = function (now) {
                    var k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
                    window.dispatchEvent(new MouseEvent('mousemove', { clientX: x0 - dir * dist * e }));
                    if (k < 1) { requestAnimationFrame(stepFrame); return; }
                    // stil laten staan zodat er geen naloop is, dan loslaten
                    setTimeout(function () {
                        window.dispatchEvent(new MouseEvent('mousemove', { clientX: x0 - dir * dist }));
                        setTimeout(function () {
                            window.dispatchEvent(new MouseEvent('mousemove', { clientX: x0 - dir * dist }));
                            window.dispatchEvent(new MouseEvent('mouseup', {}));
                            busy = false;
                        }, 40);
                    }, 40);
                };
                requestAnimationFrame(stepFrame);
            };
            ashell.querySelector('.car-prev').addEventListener('click', function () { slide(-1); });
            ashell.querySelector('.car-next').addEventListener('click', function () { slide(1); });
        }

    });
})();

// ---- SCAN NU-blokje op telefoon en tablet (tot 1024 px) ----
// Bij het aanvraagformulier en bij de klantkaarten (ONZE KLANTEN) verdwijnt het, zodat het niet over
// de velden of de kaart valt. Boven de klantkaart zou het op de zon van het microgrid staan en is het
// op wit nauwelijks te zien. Bij de assetkaarten schuift script.js het al naar boven; dat blijft zo.
document.addEventListener('DOMContentLoaded', function () {
    var widget = document.getElementById('energyscanWidget');
    var navbar = document.getElementById('navbar');
    var zones = [document.getElementById('request'), document.querySelector('.cases-carousel')].filter(Boolean);
    if (!widget || !window.matchMedia) return;
    var mq = window.matchMedia('(max-width: 1024px)');
    function update() {
        var weg = false;
        if (mq.matches) {
            var vh = window.innerHeight, navH = navbar ? navbar.offsetHeight : 64;
            zones.forEach(function (z) {
                var r = z.getBoundingClientRect();
                if (r.top < vh - 40 && r.bottom > navH) weg = true;
            });
        }
        widget.classList.toggle('draft-weg', weg);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
});
