/* ----------------------------------------
   Toestemming voor cookies (Google Consent Mode v2 + Microsoft Clarity)

   Laadt synchroon, vóór GTM, gtag en Clarity. Alles staat op 'denied'
   tot de bezoeker in de cookiebanner op Accepteren klikt; die keuze staat
   in localStorage 'cookieConsent' (zie initCookieBanner in script.js).
   Zonder toestemming sturen Google en Clarity alleen cookieloze metingen.
   ---------------------------------------- */
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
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
