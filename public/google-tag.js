/*
 * Тег Google (Google Ads) и конверсии лендинга:
 *  - «Клик WhatsApp (лендинг)» — переход на wa.me / api.whatsapp.com («Получить консультацию» и др.);
 *  - «Клик: регистрация / вход» — переход на proji.org/register или proji.org/login («Начать бесплатно»);
 *  - «Заявка: форма на лендинге» — успешная отправка формы (POST /api/demo-request или FormSubmit).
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
  var SEND_TO = 'AW-18599498266/s4dACOnutcIdEJqk96RF'; /* Клик WhatsApp (лендинг) */
  var SEND_TO_SIGNUP = 'AW-18599498266/3PrhCNCAusIdEJqk96RF'; /* Клик: регистрация / вход */
  var SEND_TO_LEAD = 'AW-18599498266/9UJfCKaGv8IdEJqk96RF'; /* Заявка: форма на лендинге */
  var SIGNUP = /^https?:\/\/(www\.)?proji\.org\/(register|login)\b/i;
  var LEAD = /(\/api\/demo-request|formsubmit\.co\/ajax\/)/i;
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

  var lastSignup = 0;
  function reportSignup(url) {
    if (!url || !SIGNUP.test(String(url))) return;
    var now = Date.now();
    if (now - lastSignup < 1500) return;
    lastSignup = now;
    gtag('event', 'conversion', { send_to: SEND_TO_SIGNUP, value: 1.0, currency: 'USD' });
  }

  document.addEventListener('click', function (e) {
    try {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      var a = t.closest('a[href]');
      if (a) {
        reportWhatsApp(a.href);
        reportSignup(a.href);
      }
      /* кнопки без ссылки: адрес назначения записан в data-cta-dest */
      var b = t.closest('[data-cta-dest]');
      if (b) reportSignup(b.getAttribute('data-cta-dest'));
    } catch (err) {}
  }, true);

  /* заявки с форм: считаем только успешный ответ сервера */
  var nativeFetch = window.fetch;
  if (typeof nativeFetch === 'function') {
    window.fetch = function (input, init) {
      var p = nativeFetch.apply(this, arguments);
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
        if (method === 'POST' && LEAD.test(url)) {
          p.then(function (res) {
            if (res && res.ok) gtag('event', 'conversion', { send_to: SEND_TO_LEAD, value: 1.0, currency: 'USD' });
          }, function () {});
        }
      } catch (err) {}
      return p;
    };
  }
})();
