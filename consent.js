/* A Lyme Life — cookie consent for UK / EU visitors (vanilla, no deps).
   Loaded synchronously in <head> BEFORE gtag, Clarity and HubSpot so their
   consent defaults are set before any of them run.

   - Visitors whose browser time zone is in Europe (EU/EEA, UK, Switzerland and
     the rest of Europe) must opt in: Google Analytics runs in cookieless
     Consent Mode, Clarity runs in no-cookie mode, and the HubSpot tracking
     code is not loaded until they click Accept.
   - Everyone else: analytics on as before (no banner).
   - The choice is stored in localStorage ('alc_consent' = granted | denied).
     window.alcConsent.reopen() shows the banner again (privacy page link).
   A static site has no server-side geo lookup, so time zone is the signal. */
(function () {
  var KEY = 'alc_consent';
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var needs = /^Europe\//.test(tz) || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)$/.test(tz);
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var granted = needs ? stored === 'granted' : stored !== 'denied';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Same queue shape as Clarity's own snippet, so calls made now are kept.
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };

  var g = granted ? 'granted' : 'denied';
  // The site runs no ads, so ad storage stays denied for everyone.
  window.gtag('consent', 'default', {
    analytics_storage: g, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: g });

  function loadHubSpot() {
    if (document.getElementById('hs-script-loader')) return;
    // HubSpot tracking code (portal 246801121, na2): records each visitor's
    // traffic source so form leads and bookings show where they came from.
    var s = document.createElement('script');
    s.id = 'hs-script-loader'; s.async = true; s.defer = true;
    s.src = 'https://js-na2.hs-scripts.com/246801121.js';
    (document.head || document.documentElement).appendChild(s);
  }
  if (granted) loadHubSpot();

  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function choose(v) {
    save(v);
    window.gtag('consent', 'update', { analytics_storage: v });
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: v });
    if (v === 'granted') loadHubSpot();
    else if (window._hsq) window._hsq.push(['revokeCookieConsent']);
    var b = document.getElementById('alcConsent');
    if (b) b.parentNode.removeChild(b);
  }

  function show() {
    if (document.getElementById('alcConsent')) return;
    var b = document.createElement('div');
    b.id = 'alcConsent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Cookie choice');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#fff;color:#2d3239;border:1px solid #d9dccf;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.15);' +
      'padding:16px 18px;font-size:15px;line-height:1.5;font-family:inherit;';
    b.innerHTML =
      '<p style="margin:0 0 12px;">May we use cookies to see how visitors use this site and how they found it? ' +
      'It helps me improve the resources here. No ads, nothing sold. ' +
      '<a href="privacy.html#cookies" style="color:#5d6e36;text-decoration:underline;">Privacy policy</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" data-v="granted" style="cursor:pointer;border:0;border-radius:999px;padding:9px 20px;font:inherit;font-weight:700;background:#6f8a42;color:#fff;">Accept</button>' +
      '<button type="button" data-v="denied" style="cursor:pointer;border:1px solid #6f8a42;border-radius:999px;padding:9px 20px;font:inherit;font-weight:700;background:#fff;color:#5d6e36;">Decline</button>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (v) choose(v);
    });
    document.body.appendChild(b);
  }

  window.alcConsent = { needed: needs, granted: granted, reopen: show };

  if (needs && stored !== 'granted' && stored !== 'denied') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
    else show();
  }
})();
