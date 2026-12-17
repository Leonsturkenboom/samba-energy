/* ----------------------------------------
   Toestemming voor cookies (Google Consent Mode v2 + Microsoft Clarity)

   Laadt synchroon, vóór GTM, gtag en Clarity. Alles staat op 'denied'
   tot de bezoeker in de cookiebanner op Accepteren klikt; die keuze staat
   in localStorage 'cookieConsent' (zie initCookieBanner in script.js).
   Zonder toestemming sturen Google en Clarity alleen cookieloze metingen.
   ---------------------------------------- */
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// data-banner="off" op de script-tag (visitekaartjes /helloAM/ en /helloLNS/): daar geen banner.
// Zonder keuze blijft alles 'denied'; op de volgende pagina komt de vraag alsnog.
var sambaConsentBanner = !(document.currentScript && document.currentScript.getAttribute('data-banner') === 'off');
window.clarity = window.clarity || function(){(window.clarity.q = window.clarity.q || []).push(arguments);};

gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
});

window.sambaConsent = function (state) {
    gtag('consent', 'update', {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state
    });
    window.clarity('consentv2', { ad_Storage: state, analytics_Storage: state });
};

(function () {
    var stored = null;
    try { stored = localStorage.getItem('cookieConsent'); } catch (e) {}
    window.sambaConsent(stored === 'accepted' ? 'granted' : 'denied');
})();

/* ----------------------------------------
   Banner op pagina's zonder eigen banner (alles behalve de homepage).
   De homepage heeft #cookieBanner en regelt het zelf in script.js.
   Zelfde keuze (localStorage 'cookieConsent'), dus één keer kiezen geldt overal.
   ---------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
    if (!sambaConsentBanner || document.getElementById('cookieBanner')) return;
    try { if (localStorage.getItem('cookieConsent')) return; } catch (e) { return; }

    var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
    var txt = en
        ? { text: 'We use cookies for analytics and advertising. We only set them after you click Accept.', accept: 'Accept', decline: 'Decline' }
        : { text: 'We gebruiken cookies voor statistieken en advertenties. Die plaatsen we pas als je op Accepteren klikt.', accept: 'Accepteren', decline: 'Weigeren' };

    var css = document.createElement('style');
    css.textContent =
        '.sc-banner{position:fixed;left:0;right:0;bottom:0;z-index:2000;background:rgba(33,33,33,.97);border-top:1px solid rgba(238,255,65,.2);padding:20px 40px;font-family:"IBM Plex Sans",sans-serif;transition:transform .5s ease}' +
        '.sc-banner.sc-hidden{transform:translateY(100%);pointer-events:none}' +
        '.sc-content{max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:24px}' +
        '.sc-text{margin:0;flex:1;font-size:.9rem;line-height:1.5;color:rgba(251,251,251,.8)}' +
        '.sc-buttons{display:flex;gap:12px;flex-shrink:0}' +
        '.sc-btn{font:600 .85rem "IBM Plex Sans",sans-serif;padding:10px 24px;border-radius:4px;cursor:pointer}' +
        '.sc-accept{background:#EEFF41;color:#212121;border:none}' +
        '.sc-decline{background:transparent;color:#FBFBFB;border:1px solid rgba(255,255,255,.3)}' +
        '@media (max-width:768px){.sc-banner{padding:16px 20px}.sc-content{flex-direction:column;text-align:center}}';
    document.head.appendChild(css);

    var banner = document.createElement('div');
    banner.className = 'sc-banner';
    banner.id = 'sambaConsentBanner';
    banner.innerHTML =
        '<div class="sc-content"><p class="sc-text"></p><div class="sc-buttons">' +
        '<button type="button" class="sc-btn sc-accept"></button>' +
        '<button type="button" class="sc-btn sc-decline"></button></div></div>';
    banner.querySelector('.sc-text').textContent = txt.text;
    banner.querySelector('.sc-accept').textContent = txt.accept;
    banner.querySelector('.sc-decline').textContent = txt.decline;

    function choose(stored, state) {
        try { localStorage.setItem('cookieConsent', stored); } catch (e) {}
        window.sambaConsent(state);
        banner.classList.add('sc-hidden');
    }
    banner.querySelector('.sc-accept').addEventListener('click', function () { choose('accepted', 'granted'); });
    banner.querySelector('.sc-decline').addEventListener('click', function () { choose('declined', 'denied'); });
    document.body.appendChild(banner);
});
