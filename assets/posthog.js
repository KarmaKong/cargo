/* Floating WhatsApp button — self-contained (injects its own CSS) */
(function mountWhatsApp() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountWhatsApp, { once: true });
    return;
  }

  var b = document.body;
  if (!b || document.querySelector('.wa-float')) return;
  var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  var msg, label;
  if (lang.indexOf('fa') === 0 || b.classList.contains('fa')) {
    msg = 'سلام، می\u200cخواهم برای حمل بار از چین به ایران استعلام بگیرم. انبار مبدأ: ؛ گمرک مقصد: ؛ کد HS: ؛ وزن kg: ؛ حجم CBM:';
    label = 'واتساپ';
  } else if (lang.indexOf('en') === 0 || b.classList.contains('en')) {
    msg = "Hello, I'd like a China\u2013Iran freight quote. Origin: ; Destination customs: ; HS code: ; Gross kg: ; CBM:";
    label = 'WhatsApp';
  } else {
    msg = '你好，想询中国到伊朗运输。始发仓：；目的海关：；HS：；毛重 KG：；体积 CBM：';
    label = 'WhatsApp';
  }
  var style = document.createElement('style');
  style.textContent = '.wa-float{position:fixed;bottom:22px;inset-inline-end:22px;z-index:60;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.22);transition:transform .18s ease,box-shadow .18s ease}.wa-float:hover{transform:scale(1.08);box-shadow:0 6px 22px rgba(0,0,0,.3)}.wa-float svg{width:30px;height:30px;fill:currentColor}@media(max-width:680px){.wa-float{width:48px;height:48px;bottom:16px;inset-inline-end:16px}.wa-float svg{width:26px;height:26px}}';
  style.textContent += '[data-quote-form] .wa-float{position:static;margin-inline-start:auto;margin-bottom:16px}';
  document.head.appendChild(style);
  var a = document.createElement('a');
  a.className = 'wa-float';
  a.href = 'https://wa.me/8615818796370?text=' + encodeURIComponent(msg);
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.setAttribute('aria-label', label);
  a.title = label;
  a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  var form = document.querySelector('[data-quote-form]');
  if (form) {
    form.prepend(a);
    return;
  }
  b.appendChild(a);
  var footer = document.querySelector('.site-footer');
  if (footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      a.style.visibility = entries[entries.length - 1].isIntersecting ? 'hidden' : '';
    }).observe(footer);
  }
})();

// PostHog analytics — official JavaScript snippet (posthog.com/docs/libraries/js,
// Option 1), served as a shared file so the project token lives in one place.
// Every published page loads this from <head>. Project: US cloud (us.i.posthog.com).
// The phc_ token is public by design (it ships in page source); the phs_ secret key
// must never go in this file or any page.
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

posthog.init('phc_zS8FuU2TC9oGtphNyabwk7PYiB7kfBAsghtWAUQKSMuF', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-08-30',
});
