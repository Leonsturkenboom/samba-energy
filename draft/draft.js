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

        'cases.eyebrow': 'Onze succesverhalen',
        'cases.title': 'Wat het oplevert in de praktijk',
        'cases.subtitle': 'Bekijk hoe bedrijven onze slimme aansturing al gebruiken met meetbaar resultaat',
        'cases.more': 'Lees het verhaal',
        'cases.note': 'gemeten over XX maanden',
        'cases.photo': 'Foto volgt',
        'cases.c1.type': 'Brouwerij',
        'cases.c1.result': 'bespaard per jaar',
        'cases.c2.type': 'Type bedrijf',
        'cases.c2.name': 'Bedrijfsnaam',
        'cases.c2.result': 'piekvermogen op de aansluiting',
        'cases.c3.type': 'Type bedrijf',
        'cases.c3.name': 'Bedrijfsnaam',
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

        'cases.eyebrow': 'Our success stories',
        'cases.title': 'What it delivers in practice',
        'cases.subtitle': 'See how companies already use our smart control with measurable results',
        'cases.more': 'Read the story',
        'cases.note': 'measured over XX months',
        'cases.photo': 'Photo to follow',
        'cases.c1.type': 'Brewery',
        'cases.c1.result': 'saved per year',
        'cases.c2.type': 'Type of business',
        'cases.c2.name': 'Company name',
        'cases.c2.result': 'peak power on the grid connection',
        'cases.c3.type': 'Type of business',
        'cases.c3.name': 'Company name',
        'cases.c3.result': 'own solar power used on site'
    });

    // Layout variant for review: /draft/?variant=a puts the result in the header
    try {
        if (new URLSearchParams(window.location.search).get('variant') === 'a') {
            document.addEventListener('DOMContentLoaded', function () {
                var section = document.getElementById('success');
                if (section) section.classList.add('cases--a');
            });
        }
    } catch (e) { /* no-op */ }
})();
