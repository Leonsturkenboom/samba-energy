/* ========================================
   DRAFT: nieuwe sectienamen + ONZE KLANTEN
   Loaded after /script.js, before DOMContentLoaded, so the init code in
   script.js picks these labels up. Move into the translations object in
   script.js when the draft goes live.
   ---------------------------------------- */
(function () {
    if (typeof translations === 'undefined') return;

    Object.assign(translations.nl, {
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
        'cases.net.grid': 'NET',
        'cases.net.sun': 'ZON',
        'cases.net.battery': 'ACCU',
        'cases.net.forecast': 'PROGNOSE',
        'cases.net.cooling': 'KOELING',
        'cases.net.forklifts': 'HEFTRUCKS',
        'cases.net.chargers': 'LAADPALEN',
        'cases.net.export': 'TERUGLEVERING',
        'cases.c1.type': 'Brouwerij',
        'cases.c1.sector': 'Food',
        'cases.c1.result': 'minder energiekosten per jaar',
        'cases.c2.type': 'Installateur',
        'cases.c2.sector': 'Energie',
        'cases.c2.result': 'piekvermogen op de aansluiting',
        'cases.c3.type': 'Type bedrijf',
        'cases.c3.name': 'Bedrijfsnaam',
        'cases.c3.sector': 'Agro',
        'cases.c3.result': 'eigen zonnestroom zelf gebruikt'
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
        'cases.subtitle': 'See how companies already use our smart control with measurable results',
        'cases.more': 'Read the story',
        'cases.photo': 'Photo to follow',
        'cases.flip': 'MICROGRID',
        'cases.back': 'BACK',
        'cases.backTitle': 'HOW IT RUNS AT',
        'cases.net.grid': 'GRID',
        'cases.net.sun': 'SUN',
        'cases.net.battery': 'BATTERY',
        'cases.net.forecast': 'FORECAST',
        'cases.net.cooling': 'COOLING',
        'cases.net.forklifts': 'FORKLIFTS',
        'cases.net.chargers': 'CHARGERS',
        'cases.net.export': 'EXPORT',
        'cases.c1.type': 'Brewery',
        'cases.c1.sector': 'Food',
        'cases.c1.result': 'lower energy costs per year',
        'cases.c2.type': 'Installer',
        'cases.c2.sector': 'Energy',
        'cases.c2.result': 'peak power on the grid connection',
        'cases.c3.type': 'Type of business',
        'cases.c3.name': 'Company name',
        'cases.c3.sector': 'Agri',
        'cases.c3.result': 'own solar power used on site'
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

        // Kaart omdraaien naar het microgrid van de klant (en terug)
        document.querySelectorAll('.case-flip').forEach(function (card) {
            var front = card.querySelector('.case-front');
            var back = card.querySelector('.case-back');
            function setFlipped(on, moveFocus) {
                card.classList.toggle('is-flipped', on);
                if (front) { front.inert = on; front.setAttribute('aria-hidden', on ? 'true' : 'false'); }
                if (back) { back.inert = !on; back.setAttribute('aria-hidden', on ? 'false' : 'true'); }
                if (!moveFocus) return;
                var target = on ? card.querySelector('.case-flip-back') : card.querySelector('.case-front .case-flip-btn');
                if (target) setTimeout(function () { target.focus({ preventScroll: true }); }, 50);
            }
            setFlipped(false, false);
            card.querySelectorAll('.case-flip-btn').forEach(function (btn) {
                btn.addEventListener('click', function () {
                    setFlipped(!card.classList.contains('is-flipped'), true);
                });
            });
        });
    });
})();
