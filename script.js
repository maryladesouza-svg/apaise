document.addEventListener("DOMContentLoaded", () => {
  // 1. Mode ultra-apaisé (réduit les transitions et les décors visuels)
  const calmBtn = document.getElementById("calmModeBtn");
  if (calmBtn) {
    calmBtn.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("calm-mode");
      calmBtn.setAttribute("aria-pressed", String(enabled));
      calmBtn.textContent = enabled
        ? "Mode ultra-apaisé : ON"
        : "Mode ultra-apaisé : OFF";
    });
  }

  // 2. Menu mobile
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Onglets Personas (Nathalie, Karim, Emma)
  const personas = {
    nathalie: {
      name: "Pourquoi travailler avec APAÏS au sein de votre établissement ?",
      role: "Directeur d'un établissement de santé",
      quote:
        "« Je souhaite améliorer la qualité des soins sans négliger le bien-être de mes équipes. »",
      objectifs:
        "Améliorer l’expérience patient, favoriser l’inclusion et renforcer la qualité de vie au travail (QVCT).",
      freins:
        "Contraintes budgétaires, besoin de preuves d’efficacité et d’une solution simple à déployer.",
      solutions: [
        "Audit sensoriel complet de l’établissement avec plan d’action chiffré.",
        "Recommandations et accompagnement dans l’aménagement modulaire des espaces.",
        "Mise à disposition de kits sensoriels pour les patients et les professionnels.",
        "Formation des équipes et plateforme de préparation avant consultation.",
      ],
      message:
        "Message clé : « Un établissement plus inclusif, pour ceux qui soignent comme pour ceux qui sont soignés. »",
    },
    karim: {
      name: "Comment APAÏS peut-il améliorer vos conditions de travail ?",
      role: "Personnel d'un établissement de santé",
      quote:
        "« Je prends soin des autres toute la journée, mais mon environnement de travail peut aussi être éprouvant pour moi. »",
      objectifs:
        "Exercer son métier dans de meilleures conditions et mieux accompagner ses patients.",
      freins:
        "Alarmes, néons, manque de temps, absence d’espaces calmes et crainte de la stigmatisation.",
      solutions: [
        "Kits sensoriels adaptés à un usage professionnel (atténuation acoustique, confort visuel).",
        "Création de zones calmes de récupération pour les équipes soignantes.",
        "Formations pratiques sur les hypersensibilités sensorielles.",
        "Fiche patient transmise en amont pour anticiper les besoins sans surcharge.",
      ],
      message:
        "Message clé : « Prendre soin de ceux qui prennent soin des autres. »",
    },
    emma: {
      name: "Comment l'accompagnement d'APAÏS pourrait-il améliorer votre expérience de soins ?",
      role: "Patient présentant des hypersensibilités",
      quote:
        "« Ce n’est pas forcément la consultation qui m’angoisse, mais tout ce qui l’entoure. »",
      objectifs:
        "Accéder aux soins sereinement, en autonomie et sans surcharge sensorielle.",
      freins:
        "Imprévus, bruit, éclairages agressifs, odeurs et attente prolongée.",
      solutions: [
        "Accompagnement numérique avant le rendez-vous : visite virtuelle et étapes claires.",
        "Déclaration en ligne de ses sensibilités avant la venue.",
        "Accès à des salles d’attente apaisantes et à des kits sensoriels.",
        "Prise en charge par des équipes sensibilisées et à l’écoute.",
      ],
      message:
        "Message clé : « Se faire soigner ne devrait pas être une épreuve sensorielle. »",
    },
  };

  const personaPanel = document.getElementById("personaPanel");
  const tabs = document.querySelectorAll(".persona-tab");

  function renderPersona(key) {
    const p = personas[key];
    if (!p || !personaPanel) return;

    personaPanel.innerHTML = `
      <div>
        <span class="card-icon-badge">${p.role}</span>
        <h3>${p.name}</h3>
        <blockquote class="persona-quote">${p.quote}</blockquote>
        <div class="persona-meta">
          <p><strong>Objectifs :</strong> ${p.objectifs}</p>
          <p><strong>Enjeux identifiés :</strong> ${p.freins}</p>
        </div>
      </div>
      <div class="persona-solutions">
        <h4>Réponses apportées par APAÏS</h4>
        <ul>
          ${p.solutions.map((item) => `<li>${item}</li>`).join("")}
        </ul>
        <p class="persona-msg">${p.message}</p>
      </div>
    `;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderPersona(tab.dataset.persona);
    });
  });

  renderPersona("nathalie");

  // 4. Simulation interactive de la plateforme patient
  const examData = {
    consultation: [
      "Accueil au secrétariat avec repère visuel simplifié (FALC).",
      "Orientation vers une zone d’attente calme ou à faible stimulation.",
      "Entretien avec le médecin (durée annoncée dès l’entrée).",
      "Remise d’un récapitulatif écrit clair avant le départ.",
    ],
    imagerie: [
      "Découverte en vidéo/visite virtuelle de l’appareil et de ses sons avant la venue.",
      "Installation en cabine calme avec éclairage tamisé.",
      "Explication étape par étape par le manipulateur avant chaque séquence.",
      "Signal convenu (poire ou geste) pour interrompre ou faire une pause.",
    ],
    prelevement: [
      "Accueil rapide sans attente prolongée en salle commune.",
      "Installation confortable en box isolé du passage.",
      "Annonce verbale calme avant chaque geste technique.",
      "Temps de récupération de quelques minutes dans un espace apaisé.",
    ],
  };

  const adaptationRules = {
    bruit: "Kit sensoriel préparé : casque anti-bruit ou bouchons filtrants disponibles dès l’accueil.",
    lumiere: "Réglage de l’éclairage sur intensité douce (néons principaux éteints si possible) + lunettes filtrantes.",
    attente: "Attente orientée vers l’espace de retrait sensoriel ou alerte SMS pour entrer directement.",
    odeurs: "Aération préalable du box et limitation des produits parfumés non indispensables.",
    imprevu: "Envoi d’un guide visuel des étapes 48 h avant + présentation orale systématique de chaque geste.",
  };

  const examTypeEl = document.getElementById("examType");
  const consentEl = document.getElementById("consentShare");
  const stepsListEl = document.getElementById("examStepsList");
  const adaptListEl = document.getElementById("adaptationsList");
  const shareStatusEl = document.getElementById("shareStatus");
  const sensitivityCheckboxes = document.querySelectorAll('input[name="sensitivity"]');

  function updatePrototypePreview() {
    if (!examTypeEl || !stepsListEl || !adaptListEl) return;

    const steps = examData[examTypeEl.value] || examData.consultation;
    stepsListEl.innerHTML = steps.map((s) => `<li>${s}</li>`).join("");

    const selected = Array.from(sensitivityCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => adaptationRules[cb.value])
      .filter(Boolean);

    if (selected.length === 0) {
      adaptListEl.innerHTML =
        "<li>Aucune sensibilité spécifique cochée — parcours standard avec repères visuels clairs.</li>";
    } else {
      adaptListEl.innerHTML = selected.map((txt) => `<li>${txt}</li>`).join("");
    }

    if (shareStatusEl && consentEl) {
      shareStatusEl.textContent = consentEl.checked
        ? "Fiche prête pour l’équipe soignante"
        : "Usage personnel uniquement (non transmis)";
    }
  }

  if (examTypeEl) examTypeEl.addEventListener("change", updatePrototypePreview);
  if (consentEl) consentEl.addEventListener("change", updatePrototypePreview);
  sensitivityCheckboxes.forEach((cb) =>
    cb.addEventListener("change", updatePrototypePreview)
  );
  updatePrototypePreview();

  // 5. Formulaire de contact simulé
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const org = document.getElementById("orgName")?.value.trim() || "votre établissement";
      const need = document.getElementById("needType")?.value || "votre besoin";
      formFeedback.textContent =
        `Simulation enregistrée : merci ! Une proposition d’accompagnement « ${need} » pour ${org} s’afficherait ici (site vitrine factice).`;
      contactForm.reset();
    });
  }
});
