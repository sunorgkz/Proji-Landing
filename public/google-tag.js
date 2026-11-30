/*
 * Тег Google (Google Ads) и конверсия «Клик WhatsApp (лендинг)».
 *
 * Согласие: работает через Google Consent Mode. До выбора в полоске cookie (public/cookie-banner.js)
 * и при «Только необходимые» хранение запрещено — Google не ставит cookie, конверсии учитываются только
 * обезличенно. После «Принять» (proji:consent = 'all') хранение разрешается.
 *
 * Конверсия: любой переход в WhatsApp (wa.me или api.whatsapp.com) — через window.open или обычную ссылку —
 * отправляет одно событие conversion в Google Ads. Сами кнопки и ссылки не меняются.
 */
(function () {
  var TAG_ID = 'GTM-K6W5XDJ6';
  var SEND_TO = 'AW-18599498266/s4dACOnutcIdEJqk96RF';
  var CONSENT_KEY = 'proji.cookie-consent';
  var WA = /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function consent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  var granted = consent() === 'all' ? 'granted' : 'denied';
  gtag('consent', 'default', {
    ad_storage: granted,
    ad_user_data: granted,
    ad_personalization: granted,
    analytics_storage: granted,
  });
  window.addEventListener('proji:consent', function (e) {
    var v = e && e.detail === 'all' ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: v,
      ad_user_data: v,
      ad_personalization: v,
      analytics_storage: v,
    });
  });

  gtag('js', new Date());
  gtag('config', TAG_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TAG_ID);
  (document.head || document.documentElement).appendChild(s);

  /* одно событие на один клик, даже если ссылка и window.open сработают вместе */
  var lastSent = 0;
  function reportWhatsApp(url) {
    if (!url || !WA.test(String(url))) return;
    var now = Date.now();
    if (now - lastSent < 1500) return;
    lastSent = now;
    gtag('event', 'conversion', { send_to: SEND_TO, value: 1.0, currency: 'USD' });
  }

  var nativeOpen = window.open;
  if (typeof nativeOpen === 'function') {
    window.open = function (url) {
      try { reportWhatsApp(url); } catch (e) {}
      return nativeOpen.apply(window, arguments);
    };
  }

  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (a) reportWhatsApp(a.href);
    } catch (err) {}
  }, true);
})();
