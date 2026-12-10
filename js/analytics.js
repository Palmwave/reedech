(() => {
  'use strict';

  const GA4_ID = 'G-8ZDGBHF03P';
  const META_PIXEL_ID = '1158591013584112';
  const CLARITY_ID = 'zqwyi02e4o';
  const CONSENT_KEY = 'reedech_consent_v1';

  let trackersLoaded = false;

  // Initialize dataLayer & gtag stub (Google Consent Mode v2 defaults to denied until accepted)
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };

  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });

  function loadScript(src) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function initTrackers() {
    if (trackersLoaded) return;
    trackersLoaded = true;

    // 1. Update Google Consent Mode v2 & load GA4
    window.gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    });
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, {
      anonymize_ip: true,
      allow_google_signals: true,
      allow_ad_personalization_signals: true,
    });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);

    // 2. Meta Pixel
    if (!window.fbq) {
      const n = (window.fbq = function () {
        if (n.callMethod) {
          n.callMethod.apply(n, arguments);
        } else {
          n.queue.push(arguments);
        }
      });
      if (!window._fbq) window._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');

    // 3. Microsoft Clarity
    if (!window.clarity) {
      window.clarity = function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
    }
  }

  // Public helper for decision-grade events (no PII)
  window.reedechTrack = function reedechTrack(eventName, params = {}) {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (saved !== 'granted') return;

      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      }

      if (typeof window.fbq === 'function') {
        if (eventName === 'lead_form_submitted') {
          window.fbq('track', 'Lead', {
            content_name: params.event_type || 'Evento',
            content_category: params.format || 'DJ + Sax',
          });
        } else if (eventName === 'whatsapp_clicked') {
          window.fbq('track', 'Contact', {
            content_name: params.placement || 'whatsapp',
          });
        }
      }
    } catch (_) {
      // Ignore storage/tracker errors gracefully
    }
  };

  function getSavedConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      return null;
    }
  }

  function setSavedConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (_) {
      // Ignore private browsing restrictions
    }
  }

  function mountConsentBanner() {
    if (document.getElementById('cookie-banner')) return;

    const banner = document.createElement('aside');
    banner.id = 'cookie-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Preferências de cookies');
    banner.innerHTML = `
      <div class="cookie-banner-text">
        <strong>Privacidade &amp; Cookies</strong>
        <p>Usamos cookies analíticos (Google Analytics, Meta Pixel e Clarity) para entender nosso público e melhorar sua experiência. Veja nossa <a href="/privacy">Política de Privacidade</a>.</p>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="btn btn-ghost btn-sm" id="cookie-decline">Recusar</button>
        <button type="button" class="btn btn-brass btn-sm" id="cookie-accept">Aceitar</button>
      </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector('#cookie-accept')?.addEventListener('click', () => {
      setSavedConsent('granted');
      banner.remove();
      initTrackers();
    });

    banner.querySelector('#cookie-decline')?.addEventListener('click', () => {
      setSavedConsent('denied');
      banner.remove();
    });
  }

  // Expose reopen hook for footer "Gerenciar cookies" link
  window.reedechOpenCookies = function reedechOpenCookies() {
    mountConsentBanner();
  };

  const saved = getSavedConsent();
  if (saved === 'granted') {
    const start = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(initTrackers, { timeout: 1500 });
      } else {
        setTimeout(initTrackers, 300);
      }
    };
    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start, { once: true });
    }
  } else if (saved !== 'denied') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mountConsentBanner, { once: true });
    } else {
      mountConsentBanner();
    }
  }

  // Bind cookie preference links
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-manage-cookies]');
    if (trigger) {
      e.preventDefault();
      mountConsentBanner();
    }
  });
})();
