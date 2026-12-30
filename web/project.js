/* G11CD project page — reads the live component record; no duplicate purchase totals. */
(function () {
  const nav = document.getElementById("nav");
  const main = document.querySelector("main");
  if (!nav || !main) return;

  const style = document.createElement("style");
  style.textContent = `
    .project-intro{margin:0 0 22px;padding:22px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(135deg,var(--card),var(--card2))}
    .project-intro .eyebrow{color:var(--green);font-weight:800;letter-spacing:1.5px;font-size:11px}
    .project-intro h2{margin:8px 0;font-size:clamp(22px,3vw,30px)}
    .project-intro p,.project-card p{color:var(--muted)}
    .project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0}
    .project-card{min-width:0;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px}
    .project-card h3{margin:0 0 12px;font-size:16px}
    .project-card ul{padding-left:20px;margin:8px 0}
    .project-card li{margin:7px 0}
    .project-metric{font-size:28px;font-weight:850;color:var(--green);letter-spacing:-.5px}
    .project-tag{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:3px 9px;font-size:11px;color:var(--green)}
    .project-checklist{list-style:none;padding:0!important}
    .project-checklist li{padding-left:26px;position:relative}
    .project-checklist li:before{content:"□";position:absolute;left:0;color:var(--green);font-size:17px;top:-2px}
    .project-note{border-left:3px solid var(--green);padding:10px 14px;background:var(--card2);border-radius:0 8px 8px 0;color:var(--muted)}
    @media(max-width:760px){.project-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  const projectButton = document.createElement("button");
  projectButton.dataset.page = "project";
  projectButton.innerHTML = '⌁ <span>Projet &amp; montage</span>';
  projectButton.type = "button";
  const configLabel = Array.from(nav.querySelectorAll(".side-label")).find(el => el.textContent.trim().toUpperCase() === "CONFIGURATION");
  if (configLabel) nav.insertBefore(projectButton, configLabel);
  else nav.appendChild(projectButton);

  const section = document.createElement("section");
  section.id = "project";
  section.className = "page hidden";
  const footer = main.querySelector("footer");
  main.insertBefore(section, footer || null);

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
  const eur = value => typeof value === "number"
    ? new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value)
    : "Non renseigné";

  function renderProject() {
    let item = null;
    try {
      if (typeof state !== "undefined" && Array.isArray(state.items)) {
        item = state.items.find(entry => entry.id === "arctic-liquid-freezer-ii-240-rgb-leboncoin-2026") || null;
      }
    } catch (_) {}
    const pricing = item?.pricing || {};
    const total = typeof pricing.total_paid_eur === "number"
      ? pricing.total_paid_eur
      : (typeof pricing.acquisition_eur === "number" ? pricing.acquisition_eur : 0) + (typeof pricing.shipping_eur === "number" ? pricing.shipping_eur : 0);
    const componentName = item?.full_name || "ARCTIC Liquid Freezer II 240 RGB";
    section.innerHTML = `
      <div class="project-intro">
        <div class="eyebrow">ASUS G11CD / PLAN D'ÉVOLUTION</div>
        <h2>Watercooling : préparation du montage</h2>
        <p>Un plan unique pour l'achat, l'installation dans le châssis et les futures évolutions AM4. Les éléments non vérifiés restent explicitement à confirmer.</p>
        <span class="project-tag">${item ? "JSON chargé depuis l'inventaire" : "Fiche en attente de chargement"}</span>
      </div>
      <div class="project-grid">
        <article class="project-card">
          <h3>🧊 Refroidissement acheté</h3>
          <strong>${escapeHtml(componentName)}</strong>
          <p><span class="project-tag">Acheté · installation à confirmer</span></p>
          <div class="project-metric">${eur(total)}</div>
          <p>Total réel enregistré, frais compris.</p>
          <ul>
            <li>Composant : ${eur(pricing.component_price_eur)}</li>
            <li>Frais de transaction : ${eur(pricing.transaction_fee_eur)}</li>
            <li>Livraison : ${eur(pricing.shipping_eur)}</li>
            <li>Format annoncé : radiateur 240 mm</li>
          </ul>
          <p class="project-note">L'annonce indique AM4/AM5 et RGB ; le kit de fixation, les accessoires et l'état physique n'ont pas encore été vérifiés.</p>
        </article>
        <article class="project-card">
          <h3>🖥️ Évolution CPU envisagée</h3>
          <ul>
            <li><strong>AMD Ryzen 7 1700X</strong> — processeur actuel, refroidissement à tester après montage.</li>
            <li><strong>AMD Ryzen 5 5600X</strong> — évolution AM4 possible.</li>
            <li><strong>AMD Ryzen 7 5700X3D</strong> — option gaming AM4 éventuelle.</li>
          </ul>
          <p class="project-note">Avant tout achat CPU : confirmer la référence de la carte mère et le support BIOS exact. Les deux évolutions restent des projets, pas des acquisitions.</p>
        </article>
      </div>
      <div class="project-grid">
        <article class="project-card">
          <h3>📏 Avant le montage</h3>
          <ul class="project-checklist">
            <li>Photographier l'intérieur et identifier précisément la carte mère.</li>
            <li>Mesurer les dégagements en façade et en haut du boîtier.</li>
            <li>Prendre en compte l'épaisseur radiateur + ventilateurs et les conflits possibles.</li>
            <li>Vérifier le kit AM4, les tuyaux, la pompe, les ventilateurs et les connecteurs.</li>
            <li>Faire un montage à blanc avant toute découpe.</li>
          </ul>
        </article>
        <article class="project-card">
          <h3>🛠️ Si une modification est nécessaire</h3>
          <ul class="project-checklist">
            <li>Étudier d'abord une fixation réversible ou un support adapté.</li>
            <li>Valider mesures, rigidité du châssis et cheminement des tuyaux.</li>
            <li>Démonter les composants avant tout travail sur le métal et éliminer les copeaux.</li>
            <li>Après montage, vérifier fuite, bruit de pompe, ventilation et températures.</li>
          </ul>
          <p class="project-note">Aucune découpe n'est planifiée tant que les mesures et le montage à blanc ne sont pas validés.</p>
        </article>
      </div>
      <p class="muted">Données de référence : Component/Cooling/arctic-liquid-freezer-ii-240-rgb.json · Plan détaillé : docs/projet-watercooling-g11cd.md</p>
    `;
  }

  projectButton.addEventListener("click", event => {
    event.stopImmediatePropagation();
    if (typeof navigate === "function") navigate("project");
    section.classList.remove("hidden");
    const title = document.getElementById("title");
    if (title) title.textContent = "Projet & montage";
    renderProject();
  });
  const refresh = document.getElementById("refresh");
  if (refresh) refresh.addEventListener("click", () => window.setTimeout(renderProject, 900));
  window.renderG11CDProject = renderProject;
})();
