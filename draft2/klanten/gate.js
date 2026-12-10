/* ========================================
   Eenvoudig inlogscherm voor een klantverhaal (draft).
   <script src="/draft2/klanten/gate.js" data-hash="..." data-title="..." data-after="/draft/"></script> bovenin <head>.
   data-after: na het inloggen naar die pagina (de startpagina), zodat die ook bekeken wordt.
   data-hash = sha256 van "naam:wachtwoord" (naam in kleine letters). Het wachtwoord staat zo
   nergens leesbaar in de code. Let op: dit houdt alleen nieuwsgierigen tegen; de pagina zelf
   en de foto's blijven via de broncode en de (openbare) repo bereikbaar.
   ======================================== */
(function () {
    var me = document.currentScript;
    var HASH = me && me.getAttribute('data-hash');
    var TITLE = (me && me.getAttribute('data-title')) || 'Klantverhaal';
    var AFTER = me && me.getAttribute('data-after');
    var KEY = 'samba-gate';
    if (!HASH) return;
    /* ingelogd blijven geldt alleen voor deze browsersessie; een oude, blijvende login wissen */
    try { localStorage.removeItem(KEY); } catch (e) { /* geen opslag */ }
    try { if (sessionStorage.getItem(KEY) === HASH) return; } catch (e) { /* geen opslag: gewoon inloggen */ }

    var root = document.documentElement;
    root.classList.add('gate-locked');
    var css = document.createElement('style');
    css.textContent =
        'html.gate-locked, html.gate-locked body { overflow: hidden !important; scroll-snap-type: none !important; }' +
        'html.gate-locked body > :not(.samba-gate) { display: none !important; }' +
        '.samba-gate { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 24px; background: #212121; color: #FBFBFB; font-family: "IBM Plex Sans", sans-serif; }' +
        '.samba-gate form { width: min(380px, 100%); }' +
        '.samba-gate img { width: 44px; height: 44px; display: block; margin-bottom: 22px; }' +
        '.samba-gate .g-kicker { display: inline-block; padding: 6px 11px; border-radius: 999px; background: #EEFF41; color: #212121; font-family: "JetBrains Mono", monospace; font-size: 0.7rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }' +
        '.samba-gate h1 { margin: 14px 0 22px; font-weight: 300; font-size: 2rem; line-height: 1.15; }' +
        '.samba-gate label { display: block; margin: 0 0 6px; font-family: "JetBrains Mono", monospace; font-size: 0.7rem; letter-spacing: 1.5px; text-transform: uppercase; color: #BDBDBD; }' +
        '.samba-gate input { box-sizing: border-box; width: 100%; height: 46px; margin: 0 0 16px; padding: 0 14px; border: 1.5px solid #4A4A4A; border-radius: 10px; background: #2B2B2B; color: #FBFBFB; font: inherit; font-size: 1rem; }' +
        '.samba-gate input:focus { outline: none; border-color: #EEFF41; }' +
        '.samba-gate button { width: 100%; height: 48px; margin-top: 4px; border: 0; border-radius: 10px; background: #EEFF41; color: #212121; font-family: "JetBrains Mono", monospace; font-size: 0.8rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; }' +
        '.samba-gate button:hover { background: #FBFBFB; }' +
        '.samba-gate .g-err { min-height: 1.4em; margin: 12px 0 0; font-size: 0.92rem; color: #F97316; }';
    document.head.appendChild(css);

    function sha256(text) {
        return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
            return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
        });
    }
    function unlock(gate) {
        root.classList.remove('gate-locked');
        gate.remove();
        /* de pagina was verborgen: animaties en slider opnieuw laten meten */
        window.dispatchEvent(new Event('resize'));
        window.dispatchEvent(new Event('scroll'));
    }
    function show() {
        var gate = document.createElement('div');
        gate.className = 'samba-gate';
        gate.innerHTML =
            '<form autocomplete="on">' +
            '<img src="/images/cases/samba-logo.png" alt="SAMBA.Energy">' +
            '<span class="g-kicker">Alleen op uitnodiging</span>' +
            '<h1></h1>' +
            '<label for="g-name">Naam</label><input id="g-name" name="username" autocomplete="username" required>' +
            '<label for="g-pass">Wachtwoord</label><input id="g-pass" name="password" type="password" autocomplete="current-password" required>' +
            '<button type="submit">Inloggen</button>' +
            '<p class="g-err" role="alert"></p>' +
            '</form>';
        gate.querySelector('h1').textContent = TITLE;
        document.body.appendChild(gate);
        var form = gate.querySelector('form'), err = gate.querySelector('.g-err');
        gate.querySelector('#g-name').focus();
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = form.username.value.trim().toLowerCase(), pass = form.password.value;
            sha256(name + ':' + pass).then(function (h) {
                if (h !== HASH) { err.textContent = 'Naam of wachtwoord klopt niet.'; form.password.value = ''; form.password.focus(); return; }
                try { sessionStorage.setItem(KEY, HASH); } catch (e2) { /* alleen deze keer */ }
                /* altijd vers laden op de startpagina: dan bouwt die op als bij een gewoon bezoek */
                if (AFTER) { location.href = AFTER; return; }
                unlock(gate);
            });
        });
    }
    /* direct tonen zodra er een body is, niet pas als de hele pagina geladen is */
    (function wait() { if (document.body) show(); else setTimeout(wait, 10); })();
})();
