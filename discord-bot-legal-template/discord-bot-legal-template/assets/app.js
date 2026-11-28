(() => {
  const cfg = window.SITE_CONFIG || {};
  const bots = Array.isArray(cfg.bots) ? cfg.bots : [];
  const params = new URLSearchParams(location.search);
  const botId = params.get("bot") || bots[0]?.id;
  const bot = bots.find(item => item.id === botId) || bots[0];
  const $ = id => document.getElementById(id);
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));

  document.querySelectorAll("#brand-name").forEach(el => el.textContent = cfg.siteName || "Bot Policies");
  document.querySelectorAll("#footer-owner").forEach(el => el.textContent = cfg.ownerName || "Your name or organization");
  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const nav = $("bot-nav");
  if (nav) {
    nav.innerHTML = bots.map(item => `
      <div class="bot-nav-group">
        <div class="bot-nav-name">${escapeHTML(item.name)}</div>
        <a class="nav-link ${item.id === botId && location.pathname.endsWith("terms.html") ? "active" : ""}" href="terms.html?bot=${encodeURIComponent(item.id)}">§ <span>Terms of Service</span></a>
        <a class="nav-link ${item.id === botId && location.pathname.endsWith("privacy.html") ? "active" : ""}" href="privacy.html?bot=${encodeURIComponent(item.id)}">◈ <span>Privacy Policy</span></a>
      </div>`).join("");
  }

  const grid = $("bot-grid");
  if (grid) {
    if ($("bot-count")) $("bot-count").textContent = `${bots.length} ${bots.length === 1 ? "BOT" : "BOTS"}`;
    grid.innerHTML = bots.map(item => `
      <article class="bot-card">
        <div class="card-top"><span class="bot-avatar">${escapeHTML((item.name || "B").slice(0,1).toUpperCase())}</span><span class="pill">DISCORD BOT</span></div>
        <h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.tagline || "")}</p>
        <div class="card-links">
          <a href="terms.html?bot=${encodeURIComponent(item.id)}">Terms of Service <span>↗</span></a>
          <a href="privacy.html?bot=${encodeURIComponent(item.id)}">Privacy Policy <span>↗</span></a>
        </div>
        ${item.inviteUrl ? `<a class="invite-link" href="${escapeHTML(item.inviteUrl)}" target="_blank" rel="noopener noreferrer">Invite bot ↗</a>` : ""}
      </article>`).join("");
  }

  if (location.pathname.endsWith("terms.html") || location.pathname.endsWith("privacy.html")) {
    const isPrivacy = location.pathname.endsWith("privacy.html");
    const title = isPrivacy ? "Privacy Policy" : "Terms of Service";
    const date = isPrivacy ? bot?.privacyUpdated : bot?.termsUpdated;
    document.title = `${title} — ${bot?.name || "Bot"}`;
    if ($("doc-title")) $("doc-title").textContent = `${bot?.name || "Bot"} — ${title}`;
    if ($("doc-subtitle")) $("doc-subtitle").textContent = isPrivacy
      ? `How ${bot?.name || "this bot"} handles information when you use it.`
      : `The rules and conditions for using ${bot?.name || "this bot"}.`;
    if ($("doc-meta")) $("doc-meta").textContent = `LAST UPDATED · ${date || "[ADD DATE]"}`;
    const sections = isPrivacy ? bot?.privacy : bot?.terms;
    if ($("document-content")) {
      $("document-content").innerHTML = (sections || []).map(section =>
        `<section><h2>${escapeHTML(section.heading)}</h2><p>${escapeHTML(section.body)}</p></section>`
      ).join("") || "<p>Policy content has not been configured yet.</p>";
    }
  }
})();