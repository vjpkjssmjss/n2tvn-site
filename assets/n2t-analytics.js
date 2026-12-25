/* N2T Studio Lightweight Privacy-Friendly Real-Time Analytics (n2tvn.com) */
(function () {
  "use strict";

  const NS = "n2tvn_com_v1";
  const API_BASE = "https://abacus.jasoncameron.dev";
  const FLAGSHIP_SLUGS = new Set([
    "volstyle", "coverglow", "auraaod", "neonedge", "fontaura", "fingerglow",
    "maxvol", "chargeglow", "notchglow", "thumbarc", "gameturbo", "waveclean"
  ]);

  function isBot() {
    const ua = (navigator.userAgent || "").toLowerCase();
    return /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|lighthouse|headlesschrome|phantomjs|wget|curl|python-urllib/i.test(ua);
  }

  function isIgnoredSelf() {
    try {
      return localStorage.getItem("n2t_ignore_self") === "1";
    } catch (_) {
      return false;
    }
  }

  function vnDateKey(dateObj) {
    const d = dateObj || new Date();
    const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
    const vn = new Date(utcMs + 7 * 3600000);
    const y = vn.getFullYear();
    const m = String(vn.getMonth() + 1).padStart(2, "0");
    const day = String(vn.getDate()).padStart(2, "0");
    return `${y}${m}${day}`;
  }

  function hit(key) {
    if (!key || isBot() || isIgnoredSelf()) return;
    const safeKey = String(key).toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 60);
    const url = `${API_BASE}/hit/${NS}/${safeKey}`;
    try {
      fetch(url, { method: "GET", mode: "cors", keepalive: true }).catch(() => {});
    } catch (_) {}
  }

  function detectSource() {
    const params = new URLSearchParams(location.search);
    const rawParam = (params.get("src") || params.get("utm_source") || params.get("ref") || "").toLowerCase();
    const ref = (document.referrer || "").toLowerCase();
    const combined = rawParam + " " + ref;

    if (/youtube|youtu\.be|\byt\b/.test(combined)) return "youtube";
    if (/facebook|fb\.com|fb\.me|l\.facebook|m\.facebook|instagram\.com\/.*fb|\bfb\b/.test(combined)) return "facebook";
    if (/tiktok|vm\.tiktok|vt\.tiktok|\btt\b/.test(combined)) return "tiktok";
    if (/pinterest|pin\.it|\bpin\b/.test(combined)) return "pinterest";
    if (/instagram|l\.instagram|\big\b/.test(combined)) return "instagram";
    if (/google\.|bing\.|duckduckgo\.|yahoo\.|yandex\.|baidu\.|search/.test(combined)) return "google";
    return "direct";
  }

  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/samsung|sm-[a-z0-9]+|galaxy/i.test(ua)) return "samsung";
    if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua)) return "ios";
    return "desktop";
  }

  function normalizeSlug(raw) {
    if (!raw) return "";
    const s = String(raw).toLowerCase().trim();
    for (const f of FLAGSHIP_SLUGS) {
      if (s === f || s.includes(f)) return f;
    }
    return s.replace(/[^a-z0-9_]/g, "_").slice(0, 32);
  }

  function trackPageView() {
    if (isBot() || isIgnoredSelf()) return;
    const path = (location.pathname || "/").toLowerCase();
    if (path.startsWith("/stats")) return; // Never count dashboard views

    const pageKey = path.startsWith("/apps") ? "page_apps" : "page_home";
    const sessionFlag = `n2t_pv_${pageKey}_${vnDateKey()}`;
    let alreadyCounted = false;
    try {
      alreadyCounted = sessionStorage.getItem(sessionFlag) === "1";
    } catch (_) {}

    if (!alreadyCounted) {
      try { sessionStorage.setItem(sessionFlag, "1"); } catch (_) {}
      hit("total_views");
      hit("day_" + vnDateKey());
      hit(pageKey);
      hit("src_" + detectSource());
      hit("dev_" + detectDevice());
    }

    // Track deep-linked ?app=<slug>
    const appParam = new URLSearchParams(location.search).get("app");
    if (appParam) {
      const slug = normalizeSlug(appParam);
      if (slug) {
        const appFlag = `n2t_app_${slug}_${vnDateKey()}`;
        let seen = false;
        try { seen = sessionStorage.getItem(appFlag) === "1"; } catch (_) {}
        if (!seen) {
          try { sessionStorage.setItem(appFlag, "1"); } catch (_) {}
          hit("app_" + slug);
        }
      }
    }
  }

  // Track outbound store clicks (Galaxy Store / Xiaomi GetApps) & App card opens
  document.addEventListener("click", function (e) {
    if (isBot() || isIgnoredSelf()) return;
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a) {
      const href = a.getAttribute("href") || "";
      if (/galaxystore\.samsung\.com|apps\.samsung\.com/i.test(href)) {
        hit("click_galaxy_store");
        hit("click_store_total");
        const m = href.match(/detail\/([^?&/]+)/i);
        if (m) {
          const slug = normalizeSlug(decodeURIComponent(m[1]));
          if (FLAGSHIP_SLUGS.has(slug)) hit("app_" + slug);
        }
        return;
      }
      if (/global\.app\.mi\.com|app\.mi\.com/i.test(href)) {
        hit("click_getapps");
        hit("click_store_total");
        return;
      }
      if (/appgallery\.huawei\.com/i.test(href)) {
        hit("click_huawei_store");
        hit("click_store_total");
        return;
      }
      if (/rustore\.ru/i.test(href)) {
        hit("click_rustore");
        hit("click_store_total");
        return;
      }
    }
    const card = e.target && e.target.closest ? e.target.closest("[data-app-id],[data-slug]") : null;
    if (card) {
      const raw = card.getAttribute("data-slug") || card.getAttribute("data-app-id") || "";
      const slug = normalizeSlug(raw);
      if (slug && FLAGSHIP_SLUGS.has(slug)) {
        hit("app_" + slug);
      }
    }
  }, true);

  window.N2TAnalytics = {
    namespace: NS,
    apiBase: API_BASE,
    hit,
    vnDateKey,
    isIgnoredSelf,
    setIgnoreSelf: function (v) {
      try { localStorage.setItem("n2t_ignore_self", v ? "1" : "0"); } catch (_) {}
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", trackPageView);
  } else {
    trackPageView();
  }
})();
