(() => {
  const KEY = "ortlif_consent_v1";
  const ALL = { necessary: true, analytics: true, marketing: true };
  const NONE = { necessary: true, analytics: false, marketing: false };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) { return null; } };
  const signals = (c) => ({
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied"
  });
  const saved = read();
  window.ORTLIF_CONSENT = saved || NONE;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "granted",
    security_storage: "granted"
  });
  if (saved) window.gtag("consent", "update", signals(saved));

  // cookies primários gravados pelas tags; apagados quando a categoria é recusada
  const dropCookies = (pattern) => {
    const host = location.hostname.split(".");
    const domains = ["", ...host.slice(0, -1).map((_, i) => "; domain=." + host.slice(i).join("."))];
    document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((name) => pattern.test(name))
      .forEach((name) => domains.forEach((domain) => { document.cookie = name + "=; Max-Age=0; path=/" + domain; }));
  };

  const banner = document.createElement("section");
  banner.className = "cookie-banner"; banner.setAttribute("role","dialog"); banner.setAttribute("aria-label","Preferências de cookies");
  banner.innerHTML = '<h2>Privacidade e cookies</h2><p>Usamos cookies essenciais para o funcionamento do site. Com sua autorização, também poderemos usar tecnologias analíticas e de marketing para entender o uso do site e mensurar campanhas. Você pode aceitar, rejeitar ou escolher suas preferências.</p><div class="cookie-actions"><button class="accept" data-choice="all">Aceitar todos</button><button class="reject" data-choice="necessary">Somente necessários</button><a href="/consentimento/">Personalizar</a></div><div class="cookie-note">Consulte nossa <a href="/privacidade/">Política de Privacidade</a> e <a href="/cookies/">Política de Cookies</a>.</div>';

  // única porta de gravação: usada pelo aviso e pela página /consentimento/
  const save = (consent) => {
    let stored = true;
    try { localStorage.setItem(KEY, JSON.stringify(consent)); } catch (_) { stored = false; }
    window.ORTLIF_CONSENT = consent;
    window.gtag("consent", "update", signals(consent));
    if (!consent.analytics) dropCookies(/^_ga($|_)|^_gid$/);
    if (!consent.marketing) dropCookies(/^_gcl_|^li_fat_id$/);
    if (window.__ortlifGtmReady === true) window.dataLayer.push({ event: "ortlif_consent_update" });
    banner.classList.remove("is-visible");
    window.dispatchEvent(new CustomEvent("ortlif:consent-updated", { detail: consent }));
    return stored;
  };

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("consent-form");
    document.body.appendChild(banner);
    // na própria página de preferências o aviso cobriria os controles
    if (!saved && !form) banner.classList.add("is-visible");
    banner.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-choice]");
      if (btn) save(btn.dataset.choice === "all" ? ALL : NONE);
    });

    if (!form) return;
    const status = document.getElementById("consent-status");
    const fill = (c) => {
      form.elements.analytics.checked = !!c.analytics;
      form.elements.marketing.checked = !!c.marketing;
    };
    fill(window.ORTLIF_CONSENT);
    if (!saved) status.textContent = "Você ainda não registrou uma escolha.";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const choice = e.submitter && e.submitter.value;
      const consent = choice === "all" ? ALL : choice === "necessary" ? NONE
        : { necessary: true, analytics: form.elements.analytics.checked, marketing: form.elements.marketing.checked };
      const stored = save(consent);
      fill(consent);
      status.textContent = stored ? "Preferências salvas." : "Preferências aplicadas, mas o navegador não permitiu salvá-las.";
    });
  });
})();
