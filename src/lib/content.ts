export type Locale = "fr" | "en";

export const profile = {
  name: "Emmanuel Turanus SANTOS",
  shortName: "ETS",
  email: "lesinfosspecial@gmail.com",
  phone: "+229 01 67 70 28 87",
  phoneHref: "tel:+2290167702887",
  location: {
    fr: "Abomey-Calavi, Bénin",
    en: "Abomey-Calavi, Benin",
  },
  availability: {
    fr: "Télétravail ou présentiel · Afrique, Amérique, Europe",
    en: "Remote or on-site · Africa, Americas, Europe",
  },
  photoPath: "/emmanuel-santos.jpg",
  mlLab:
    "https://github.com/lesinfosspecial-wq/ML-PRACTICE-LAB",
  huggingFace: "https://huggingface.co/",
} as const;

/**
 * LIENS DES PROJETS
 * Colle l’URL complète entre les guillemets, par exemple :
 *   mirheTv: "https://exemple.com",
 * Laisse "" si tu n’as pas encore le lien : le bouton n’apparaîtra pas.
 * Un seul lien suffit pour le français et l’anglais.
 */
export const projectLinks = {
  mirheTv: "https://play.google.com/store/apps/details?id=com.mirhetv.mirhetv", // Plateforme de diffusion Mirhe TV
  caisseOlaChris: "", // Caisse & factures normalisées
  patientsArbreDeVie: "https://cimavplus.com/", // Gestion interne des patients
  ramaFinance: "", // Gestion des services Rama Finance
  pretsExcellys: "https://play.google.com/store/apps/details?id=com.excellysaccademy.excellysaccademy", // Prêts Excellys Academy
  recueilChants: "https://play.google.com/store/apps/details?id=com.recueil_chant.recueil_chant", // Recueil de chants
  ecommerceOlaChris: "", // Ola-Chris Market digital
  logeMoi: "https://play.google.com/store/apps/details?id=com.logemoi.logemoi", // Loge Moi
  arnosShop: "https://play.google.com/store/apps/details?id=com.arnosshop.arnosshop", // ArnoS Shop
  bethelShop: "https://play.google.com/store/apps/details?id=com.bethelshop.boutique_app", // Bethel Shop
  healthbook: "https://play.google.com/store/apps/details?id=com.healthbook10.healthbook", // Healthbook
  kcin: "https://play.google.com/store/apps/details?id=com.kcin.app", // K-CIN
  shalomEspaceVert: "https://shalomespacevert.com", // SHALOM ESPACE VERT
  shybTp: "https://shybtp.com", // SHYB-TP
  ticketchap: "https://ticketschap.com", // Ticketchap
  windoTravel: "https://windotravelafrica.com", // Windo Travel
  agriConnect: "https://github.com/lesinfosspecial-wq/Agriconnect.git", // AgriConnect
  secondLook: "", // SecondLook
  cyberSentinel: "", // CyberSentinel AI
  agriPhare: "", // AgriPhare / GRENIA
  labAi: "", // LabAI
  agroclimaCiviscope: "", // AGROCLIMA & CIVISCOPE
  eveilEnfant: "", // Éveil de l’Enfant
  predictionPrix: "", // Prédiction de prix
} as const;

export type ProjectId = keyof typeof projectLinks;

export function cvDownloadPath(locale: Locale) {
  return `/cv?lang=${locale}`;
}

export function cvFileName(locale: Locale) {
  return locale === "en"
    ? "CV_Emmanuel_Turanus_SANTOS_EN.pdf"
    : "CV_Emmanuel_Turanus_SANTOS.pdf";
}

export const copy = {
  fr: {
    metaTitle: "Emmanuel Turanus SANTOS — Développeur & praticien IA",
    metaDescription:
      "Portfolio d’Emmanuel Turanus SANTOS : développeur freelance web, mobile, data science et intelligence artificielle. Master 1 IA à l’IFRI.",
    nav: [
      { href: "#apropos", label: "À propos" },
      { href: "#competences", label: "Compétences" },
      { href: "#ia", label: "IA" },
      { href: "#parcours", label: "Parcours" },
      { href: "#projets", label: "Projets" },
      { href: "#concours", label: "Concours" },
      { href: "#contact", label: "Contact" },
    ],
    ctaWork: "Voir les projets",
    ctaCv: "Télécharger le CV",
    ctaContact: "Me contacter",
    langLabel: "EN",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    heroEyebrow: "Développeur freelance · Data science & intelligence artificielle",
    heroLead:
      "Je conçois des produits numériques et des modèles qui prennent de vraies décisions : applications web et mobiles, analyse de données, machine learning, computer vision et NLP.",
    heroStack: "Web · Mobile · Data · IA",
    heroCardTitle: "Produits, données, modèles.",
    stats: [
      { value: "2+", label: "ans d’expérience en développement" },
      { value: "8", label: "algorithmes ML travaillés un par un" },
      { value: "1re", label: "place ESIG TECH ARENA 2026" },
      { value: "M1", label: "Intelligence Artificielle, IFRI" },
    ],
    identity: [
      { k: "Statut", v: "Freelance" },
      { k: "Rôle", v: "Développement & IA" },
      { k: "Études", v: "Master 1 IA, IFRI" },
      { k: "Base", v: "Abomey-Calavi, Bénin" },
    ],
    aboutTitle: "À propos",
    aboutKicker: "Qui je suis",
    aboutBody: [
      "Développeur web et mobile avec plus de 2 ans d’expérience dans la conception de solutions digitales pour des entreprises, des institutions et des startups. J’interviens sur Flutter, Laravel, PHP, JavaScript et l’architecture d’applications.",
      "En parallèle, je travaille la data science et l’intelligence artificielle : exploration de données, entraînement et évaluation de modèles, computer vision, NLP et déploiement. Étudiant en Master 1 Intelligence Artificielle à l’IFRI, je relie le produit, les données et le modèle pour des solutions concrètes, utilisables et maintenables.",
    ],
    aboutPoints: [
      "Développement web, mobile et métier",
      "Machine learning et évaluation de modèles",
      "Computer Vision et NLP",
      "Leadership et gestion de projet technique",
    ],
    skillsTitle: "Compétences",
    skillsKicker: "Ce que j’utilise",
    skillGroups: [
      {
        title: "Produit & livraison",
        items: [
          "Développement de produits digitaux",
          "Gestion de projet technique",
          "Analyse des besoins métier",
          "Coordination d’équipes",
          "Déploiement et maintenance",
          "Optimisation de l’expérience utilisateur",
        ],
      },
      {
        title: "Stack principale",
        items: [
          "Flutter / Dart",
          "Laravel",
          "PHP",
          "JavaScript",
          "Node.js et Next.js",
          "Python",
          "MySQL",
          "HTML / CSS",
        ],
      },
      {
        title: "Data science",
        items: [
          "Python, Pandas, NumPy",
          "Analyse exploratoire (EDA)",
          "Nettoyage et préparation des données",
          "Matplotlib, Seaborn, Jupyter",
          "Séparation Train / Test",
          "Métriques et interprétation",
        ],
      },
      {
        title: "Machine learning",
        items: [
          "Régression linéaire et logistique",
          "Arbres de décision et Random Forest",
          "KNN, SVM, Naive Bayes",
          "K-Means (clustering)",
          "Entraînement, évaluation, hyperparamètres",
          "Scikit-learn",
          "Modèles hybrides",
          "Sauvegarde et déploiement (FastAPI / Flask)",
        ],
      },
      {
        title: "IA appliquée",
        items: [
          "Computer Vision",
          "NLP et classification de textes",
          "Llama",
          "Hugging Face",
          "Kaggle",
          "Zindi",
          "Aide à la décision",
          "IA pour la santé, l’agritech et la cybersécurité",
          "Master 1 Intelligence Artificielle, IFRI",
        ],
      },
      {
        title: "Outils & autres",
        items: [
          "Git, Linux, APIs REST",
          "Vercel, Render, Supabase",
          "Play Console",
          "Intégration d’API de paiement",
          "Java, C++, Visual Basic",
          "WordPress, Arduino",
        ],
      },
    ],
    aiTitle: "Intelligence artificielle",
    aiKicker: "Data science & machine learning",
    aiLead:
      "Je ne me limite pas au développement d’applications. J’apprends chaque algorithme de machine learning séparément, je l’évalue sur des données réelles, puis je le déploie dans une application utile.",
    aiPipelineTitle: "Ma méthode",
    aiPipeline: [
      "Identifier un problème réel",
      "Choisir l’algorithme adapté",
      "Constituer et préparer le dataset",
      "Entraîner et évaluer le modèle",
      "Automatiser une décision ou une prédiction",
      "Déployer le modèle dans une application",
    ],
    aiAlgoTitle: "Algorithmes que je pratique",
    aiAlgos: [
      {
        title: "Régression linéaire",
        text: "Prédire une valeur numérique continue à partir de variables explicatives.",
      },
      {
        title: "Régression logistique",
        text: "Estimer une probabilité d’appartenance à une classe, puis décider avec un seuil.",
      },
      {
        title: "Arbres de décision",
        text: "Apprendre des règles de classification ou de prédiction, lisibles et interprétables.",
      },
      {
        title: "Random Forest",
        text: "Combiner plusieurs arbres pour des prédictions plus stables sur des données imparfaites.",
      },
      {
        title: "KNN",
        text: "Prédire à partir des observations les plus proches dans l’espace des features.",
      },
      {
        title: "SVM",
        text: "Séparer les classes avec une marge maximale, y compris via un noyau.",
      },
      {
        title: "Naive Bayes",
        text: "Classer rapidement à partir de probabilités, utile pour le texte et le filtrage.",
      },
      {
        title: "K-Means",
        text: "Regrouper automatiquement des observations selon leur similarité, sans étiquettes.",
      },
    ],
    aiHybridTitle: "Projets hybrides",
    aiHybrid:
      "Je combine ensuite plusieurs algorithmes dans des systèmes concrets : agriculture intelligente, cybersécurité, et risque hospitalier.",
    aiLabCta: "Voir le labo ML sur GitHub",
    aiLabNote:
      "ML-PRACTICE-LAB : bibliothèque de projets d’entraînement, Python, Scikit-learn, Pandas, visualisation et déploiement FastAPI.",
    aiPlatformsTitle: "Modèles et plateformes",
    aiPlatforms:
      "J’utilise aussi Llama, et je connais Hugging Face, Kaggle et Zindi pour explorer des modèles, des jeux de données et des compétitions de data science.",
    aiHuggingFaceCta: "Hugging Face",
    pathTitle: "Parcours",
    pathKicker: "Expérience",
    experience: [
      {
        period: "Aujourd’hui",
        role: "Développeur freelance",
        org: "Indépendant · Bénin et à distance",
        text: "Conception, développement et maintenance de sites, d’applications mobiles, de logiciels métier, et de solutions data / IA pour des clients.",
      },
      {
        period: "Févr. 2026 – mai 2026",
        role: "Développeur — plateforme de diffusion TV",
        org: "Mirhe TV · Cotonou",
        text: "Création d’une plateforme de diffusion TV 24 h/24 pour Mirhe TV.",
      },
      {
        period: "2025 – 2026",
        role: "Chef d’équipe / Responsable du département informatique",
        org: "ArnoS Tech · Parakou",
        text: "Accompagnement de la transformation digitale des entreprises : conception et pilotage de solutions numériques, puis collaboration en prestation (conception, développement et maintenance).",
      },
      {
        period: "2024 – 2026",
        role: "Développeur web et mobile",
        org: "ArnoS Tech · Parakou",
        text: "Création de sites, d’applications mobiles et desktop ; maintenance de sites web et d’autres plateformes.",
      },
      {
        period: "Depuis août 2024",
        role: "Développeur — logiciel de gestion",
        org: "Rama Finance · Calavi",
        text: "Création du logiciel de gestion de chaque service de l’entreprise. Aujourd’hui, je m’occupe surtout de la maintenance et du suivi de ce système.",
      },
      {
        period: "Mars 2024 – 2025",
        role: "Développeur d’applications mobiles — gestion de prêts",
        org: "Excellys Academy · Calavi",
        text: "Application mobile pour les services de prêt : gestion des dossiers, paiement des échéances, suivi du calendrier de remboursement et cotisations depuis le smartphone.",
      },
      {
        period: "Depuis mars 2024",
        role: "Hébergeur d’applications mobiles et de sites",
        org: "Indépendant · En ligne",
        text: "Hébergement et publication de sites web et d’applications mobiles Flutter : plus de 10 applications publiées sur le Play Store.",
      },
      {
        period: "Depuis oct. 2023",
        role: "Développeur d’applications, logiciels et sites",
        org: "Ola-Chris Market · Parakou",
        text: "Logiciel de gestion des stocks, application mobile e-commerce, site e-commerce avec paiement MTN, et publicité du supermarché.",
      },
      {
        period: "2023 – 2024",
        role: "Développeur — gestion des membres",
        org: "Église MEF · Lokossa",
        text: "Création d’un logiciel de gestion des membres de l’église.",
      },
    ],
    otherRolesTitle: "Autres missions",
    otherRoles: [
      "Community Manager — M’VADO, Comè (depuis août 2024)",
      "Community Manager — Institut Universitaire Les Cours Sonou Caboma (depuis juin 2024)",
    ],
    projectsTitle: "Projets",
    projectsKicker: "Livraisons",
    filters: [
      { id: "all", label: "Tous" },
      { id: "clients", label: "Clients" },
      { id: "ai", label: "Data & IA" },
      { id: "labs", label: "Initiatives" },
    ],
    projectLinkCta: "Voir le projet",
    projects: [
      {
        id: "mirheTv",
        cat: "clients",
        tag: "TV / Web",
        title: "Plateforme de diffusion Mirhe TV",
        text: "Plateforme de diffusion TV 24 h/24 conçue pour Mirhe TV.",
      },
      {
        id: "caisseOlaChris",
        cat: "clients",
        tag: "Logiciel métier",
        title: "Caisse & factures normalisées",
        text: "Logiciel de caisse pour Ola-Chris Market : stocks magasin et rayon, ventes avec factures normalisées, rapports périodiques.",
      },
      {
        id: "patientsArbreDeVie",
        cat: "clients",
        tag: "Santé",
        title: "Gestion interne des patients",
        text: "Site pour le Centre d’imagerie médicale Arbre de Vie : suivi interne et consultation des analyses par les patients, sans déplacement.",
      },
      {
        id: "ramaFinance",
        cat: "clients",
        tag: "Finance",
        title: "Gestion des services Rama Finance",
        text: "Logiciel de gestion couvrant chaque service de l’entreprise.",
      },
      {
        id: "pretsExcellys",
        cat: "clients",
        tag: "Mobile",
        title: "Prêts Excellys Academy",
        text: "Application mobile pour gérer les prêts, payer les échéances et suivre le calendrier de remboursement depuis le téléphone.",
      },
      {
        id: "recueilChants",
        cat: "clients",
        tag: "Mobile",
        title: "Recueil de chants",
        text: "Application Chantre Uni : cantiques, louanges et chants spéciaux, avec recherche, favoris et lecture audio.",
      },
      {
        id: "ecommerceOlaChris",
        cat: "clients",
        tag: "E-commerce",
        title: "Ola-Chris Market digital",
        text: "Gestion des stocks, application mobile de commande et livraison, site e-commerce avec paiement MTN via API.",
      },
      {
        id: "logeMoi",
        cat: "clients",
        tag: "Mobile · Immobilier",
        title: "Loge Moi",
        text: "Application de recherche et de location de chambres, parcelles et autres biens : annonces, carte, messagerie et réservation.",
      },
      {
        id: "arnosShop",
        cat: "clients",
        tag: "Mobile · E-commerce",
        title: "ArnoS Shop",
        text: "Application d’achat de pièces électroniques, câbles réseau et matériel informatique.",
      },
      {
        id: "healthbook",
        cat: "clients",
        tag: "Mobile · Santé",
        title: "Healthbook",
        text: "Application d’urgence : appel SOS en un clic et partage automatique de la localisation avec le centre d’appel.",
      },
      {
        id: "shalomEspaceVert",
        cat: "clients",
        tag: "Site web",
        title: "SHALOM ESPACE VERT",
        text: "Site vitrine pour une entreprise d’environnement, de BTP, d’immobilier et de services généraux.",
      },
      {
        id: "shybTp",
        cat: "clients",
        tag: "Site web",
        title: "SHYB-TP",
        text: "Site pour une entreprise d’hydraulique et de BTP : forages, châteaux d’eau, réseaux et ouvrages de génie civil.",
      },
      {
        id: "ticketchap",
        cat: "clients",
        tag: "Billetterie",
        title: "Ticketchap",
        text: "Billetterie en ligne : achat de tickets, paiement Mobile Money ou carte, et envoi du billet QR.",
      },
      {
        id: "windoTravel",
        cat: "clients",
        tag: "Site web",
        title: "Windo Travel",
        text: "Site d’agence de voyages en Afrique de l’Ouest, avec des circuits au Bénin et dans la région.",
      },
      {
        id: "bethelShop",
        cat: "labs",
        tag: "Mobile · E-commerce",
        title: "Bethel Shop",
        text: "Application d’achat en ligne : catalogue, panier, commandes, favoris et suivi des achats.",
      },
      {
        id: "kcin",
        cat: "labs",
        tag: "Mobile · Éducation",
        title: "K-CIN",
        text: "Application de communication universitaire : informations, emplois du temps et notifications selon le public concerné.",
      },
      {
        id: "agriConnect",
        cat: "ai",
        tag: "1re place · Togo 2026",
        title: "AgriConnect",
        text: "Plateforme reliant les agriculteurs aux acheteurs pour limiter les pertes. ESIG TECH ARENA 2026.",
      },
      {
        id: "secondLook",
        cat: "ai",
        tag: "Santé · Computer Vision",
        title: "SecondLook",
        text: "RadioAssist + RiskCare : aide à l’analyse de radiographies thoraciques. Hackathon Technologies Médicales Connectées, Laâyoune 2026, chef d’équipe. Python, Flutter.",
      },
      {
        id: "cyberSentinel",
        cat: "ai",
        tag: "Cybersécurité · NLP",
        title: "CyberSentinel AI",
        text: "Classification de messages malveillants (phishing, arnaque, spam) avec explication claire, dans le contexte du Mobile Money ouest-africain. AI4Youth 2026.",
      },
      {
        id: "agriPhare",
        cat: "ai",
        tag: "Agritech · IA frugale",
        title: "AgriPhare / GRENIA",
        text: "Conseil cultural et valorisation post-récolte : semis, conservation, timing de vente. AgriChallenge UM6P, AubeIA Africa / BAIC 2026.",
      },
      {
        id: "labAi",
        cat: "ai",
        tag: "EdTech",
        title: "LabAI",
        text: "Laboratoire virtuel : hypothèses, paramètres, animations et accompagnement pédagogique par IA. CADev / Systalink Challenge 2026.",
      },
      {
        id: "agroclimaCiviscope",
        cat: "ai",
        tag: "Aide à la décision",
        title: "AGROCLIMA & CIVISCOPE",
        text: "Deux systèmes d’aide à la décision : l’un pour les agriculteurs, l’autre pour accélérer la décision publique. DSI Award 2026.",
      },
      {
        id: "eveilEnfant",
        cat: "labs",
        tag: "EdTech",
        title: "Éveil de l’Enfant",
        text: "Initiative entrepreneuriale pour rendre les sciences concrètes : ateliers, matériel pédagogique local, partenariats écoles et défis scientifiques.",
      },
      {
        id: "predictionPrix",
        cat: "ai",
        tag: "Kaggle · Data science",
        title: "Prédiction de prix",
        text: "Nettoyage, analyse exploratoire et comparaison de modèles ; forêt aléatoire à environ 5,5 % de MAPE. Kin Data Challenge 2026.",
      },
    ],
    awardsTitle: "Hackathons & concours",
    awardsKicker: "Compétitions",
    awards: [
      {
        title: "AgriConnect",
        meta: "ESIG TECH ARENA 2026, Togo · 1re place",
      },
      {
        title: "SecondLook (RadioAssist + RiskCare)",
        meta: "Hackathon Technologies Médicales Connectées, Laâyoune, Maroc, 2026 · Chef d’équipe",
      },
      {
        title: "CyberSentinel AI",
        meta: "Hackathon AI4Youth 2026 (Neuractif)",
      },
      {
        title: "AgriPhare / GRENIA",
        meta: "AgriChallenge UM6P · AubeIA Africa / BAIC · 2026",
      },
      {
        title: "LabAI",
        meta: "CADev / Systalink Challenge · 2026",
      },
      {
        title: "AGROCLIMA et CIVISCOPE",
        meta: "DSI Award 2026",
      },
      {
        title: "KAPACIA — scoring de microcrédit",
        meta: "Hackathon CIF",
      },
      {
        title: "Prédiction de prix",
        meta: "Kin Data Challenge 2026 — Kaggle",
      },
    ],
    eduTitle: "Formation",
    eduKicker: "Diplômes & certifications",
    education: [
      {
        period: "2026–2027",
        title: "Master 1 en Intelligence Artificielle",
        place: "IFRI · Abomey-Calavi, Bénin",
      },
      {
        period: "2022–2025",
        title: "Licence professionnelle en Système informatique et logiciel",
        place: "Institut Universitaire Les Cours Sonou · Licence validée, Attestation d’État",
      },
      {
        period: "2021–2022",
        title: "Baccalauréat Série C",
        place: "CEG 2 Lokossa",
      },
    ],
    internshipTitle: "Stage professionnel",
    internship:
      "TPAPY, Porto-Novo (juil.–oct. 2023) : applications mobiles Flutter, PHP avancé en architecture MVC, site e-commerce Laravel avec API de paiement.",
    certsTitle: "OpenClassrooms",
    certs: [
      "Réalisez un test d’intrusion web (2025)",
      "Concevez votre réseau TCP/IP (2025)",
      "Initiez-vous à Linux (2023)",
      "Apprenez les bases du langage Python (2022)",
      "Créez votre site web avec HTML5 et CSS3 (2022)",
      "Apprenez à programmer en C (2022)",
    ],
    contactTitle: "Contact",
    contactKicker: "Travaillons ensemble",
    contactLead:
      "Disponible pour une mission de développement, un projet data / IA, ou un produit à concevoir. Écrivez-moi : je réponds rapidement.",
    contactEmail: "E-mail",
    contactPhone: "Téléphone",
    contactPlace: "Localisation",
    contactFormName: "Nom",
    contactFormEmail: "Votre e-mail",
    contactFormMessage: "Message",
    contactSubmit: "Ouvrir l’e-mail",
    contactNote: "Le formulaire ouvre votre messagerie avec le message prérempli.",
    refsNote: "Références disponibles sur demande.",
    languagesTitle: "Langues",
    languages: ["Français", "Anglais"],
    cvProfile: "Profil",
    cvSkills: "Compétences",
    cvExperience: "Expérience professionnelle",
    cvEducation: "Formation",
    cvProjects: "Projets",
    cvAwards: "Hackathons et concours",
    cvLinks: "Liens",
    cvMlLab: "Labo ML",
    footer: "Conçu pour être déployé sur Vercel.",
  },
  en: {
    metaTitle: "Emmanuel Turanus SANTOS — Developer & AI practitioner",
    metaDescription:
      "Portfolio of Emmanuel Turanus SANTOS: freelance developer in web, mobile, data science and artificial intelligence. Master 1 AI student at IFRI.",
    nav: [
      { href: "#apropos", label: "About" },
      { href: "#competences", label: "Skills" },
      { href: "#ia", label: "AI" },
      { href: "#parcours", label: "Experience" },
      { href: "#projets", label: "Work" },
      { href: "#concours", label: "Awards" },
      { href: "#contact", label: "Contact" },
    ],
    ctaWork: "See the work",
    ctaCv: "Download CV",
    ctaContact: "Get in touch",
    langLabel: "FR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    heroEyebrow: "Freelance developer · Data science & artificial intelligence",
    heroLead:
      "I build useful digital products and models that support real decisions: web and mobile apps, data analysis, machine learning, computer vision, and NLP.",
    heroStack: "Web · Mobile · Data · AI",
    heroCardTitle: "Products, data, models.",
    stats: [
      { value: "2+", label: "years of software experience" },
      { value: "8", label: "ML algorithms practiced one by one" },
      { value: "1st", label: "place, ESIG TECH ARENA 2026" },
      { value: "M1", label: "Artificial Intelligence, IFRI" },
    ],
    identity: [
      { k: "Status", v: "Freelance" },
      { k: "Role", v: "Development & AI" },
      { k: "Study", v: "Master 1 AI, IFRI" },
      { k: "Base", v: "Abomey-Calavi, Benin" },
    ],
    aboutTitle: "About",
    aboutKicker: "Who I am",
    aboutBody: [
      "Web and mobile developer with more than 2 years of experience building digital solutions for companies, institutions, and startups. I work with Flutter, Laravel, PHP, JavaScript, and application architecture.",
      "In parallel, I work on data science and artificial intelligence: data exploration, model training and evaluation, computer vision, NLP, and deployment. As a Master 1 Artificial Intelligence student at IFRI, I connect product, data, and models into solutions that are concrete, usable, and maintainable.",
    ],
    aboutPoints: [
      "Web, mobile, and business software",
      "Machine learning and model evaluation",
      "Computer Vision and NLP",
      "Leadership and technical project management",
    ],
    skillsTitle: "Skills",
    skillsKicker: "What I use",
    skillGroups: [
      {
        title: "Product & delivery",
        items: [
          "Digital product development",
          "Technical project management",
          "Business needs analysis",
          "Team coordination",
          "Deployment and maintenance",
          "UX optimization",
        ],
      },
      {
        title: "Core stack",
        items: [
          "Flutter / Dart",
          "Laravel",
          "PHP",
          "JavaScript",
          "Node.js and Next.js",
          "Python",
          "MySQL",
          "HTML / CSS",
        ],
      },
      {
        title: "Data science",
        items: [
          "Python, Pandas, NumPy",
          "Exploratory data analysis",
          "Data cleaning and preparation",
          "Matplotlib, Seaborn, Jupyter",
          "Train / test split",
          "Metrics and interpretation",
        ],
      },
      {
        title: "Machine learning",
        items: [
          "Linear and logistic regression",
          "Decision trees and Random Forest",
          "KNN, SVM, Naive Bayes",
          "K-Means clustering",
          "Training, evaluation, hyperparameters",
          "Scikit-learn",
          "Hybrid models",
          "Saving and deploying models (FastAPI / Flask)",
        ],
      },
      {
        title: "Applied AI",
        items: [
          "Computer Vision",
          "NLP and text classification",
          "Llama",
          "Hugging Face",
          "Kaggle",
          "Zindi",
          "Decision support systems",
          "AI for health, agritech, and cybersecurity",
          "Master 1 Artificial Intelligence, IFRI",
        ],
      },
      {
        title: "Tools & more",
        items: [
          "Git, Linux, REST APIs",
          "Vercel, Render, Supabase",
          "Play Console",
          "Payment API integration",
          "Java, C++, Visual Basic",
          "WordPress, Arduino",
        ],
      },
    ],
    aiTitle: "Artificial intelligence",
    aiKicker: "Data science & machine learning",
    aiLead:
      "I do more than ship applications. I learn each machine learning algorithm on its own, evaluate it on real data, then deploy it in a useful application.",
    aiPipelineTitle: "My method",
    aiPipeline: [
      "Identify a real problem",
      "Choose the right algorithm",
      "Build and prepare the dataset",
      "Train and evaluate the model",
      "Automate a decision or a prediction",
      "Deploy the model in an application",
    ],
    aiAlgoTitle: "Algorithms I practice",
    aiAlgos: [
      {
        title: "Linear regression",
        text: "Predict a continuous numeric value from explanatory variables.",
      },
      {
        title: "Logistic regression",
        text: "Estimate the probability that an observation belongs to a class, then decide with a threshold.",
      },
      {
        title: "Decision trees",
        text: "Learn readable classification or prediction rules.",
      },
      {
        title: "Random Forest",
        text: "Combine several trees for more stable predictions on imperfect data.",
      },
      {
        title: "KNN",
        text: "Predict from the nearest observations in feature space.",
      },
      {
        title: "SVM",
        text: "Separate classes with a maximum margin, including through a kernel.",
      },
      {
        title: "Naive Bayes",
        text: "Classify quickly from probabilities, useful for text and filtering.",
      },
      {
        title: "K-Means",
        text: "Group observations by similarity when no labels are known in advance.",
      },
    ],
    aiHybridTitle: "Hybrid projects",
    aiHybrid:
      "I then combine several algorithms in concrete systems: smart agriculture, cybersecurity, and hospital risk.",
    aiLabCta: "See the ML lab on GitHub",
    aiLabNote:
      "ML-PRACTICE-LAB: a library of training projects with Python, Scikit-learn, Pandas, visualization, and FastAPI deployment.",
    aiPlatformsTitle: "Models and platforms",
    aiPlatforms:
      "I also use Llama, and I know Hugging Face, Kaggle, and Zindi for exploring models, datasets, and data science competitions.",
    aiHuggingFaceCta: "Hugging Face",
    pathTitle: "Experience",
    pathKicker: "Career",
    experience: [
      {
        period: "Now",
        role: "Freelance developer",
        org: "Independent · Benin and remote",
        text: "Design, development, and maintenance of websites, mobile apps, business software, and data / AI solutions for clients.",
      },
      {
        period: "Feb 2026 – May 2026",
        role: "Developer — TV broadcasting platform",
        org: "Mirhe TV · Cotonou",
        text: "Built a 24/7 TV broadcasting platform for Mirhe TV.",
      },
      {
        period: "2025 – 2026",
        role: "Team lead / Head of IT",
        org: "ArnoS Tech · Parakou",
        text: "Supported companies through digital transformation: designing and steering software solutions, then continued as a contractor for design, development, and maintenance.",
      },
      {
        period: "2024 – 2026",
        role: "Web and mobile developer",
        org: "ArnoS Tech · Parakou",
        text: "Built websites, mobile and desktop apps; maintained websites and other platforms.",
      },
      {
        period: "Since Aug 2024",
        role: "Developer — management software",
        org: "Rama Finance · Calavi",
        text: "Built management software covering each department of the company. I now mainly maintain and support that system.",
      },
      {
        period: "Mar 2024 – 2025",
        role: "Mobile developer — loan management",
        org: "Excellys Academy · Calavi",
        text: "Mobile app for loan services: file management, installment payments, repayment calendar, and contributions from the smartphone.",
      },
      {
        period: "Since Mar 2024",
        role: "Publisher of mobile apps and websites",
        org: "Independent · Online",
        text: "Hosting and publishing websites and Flutter apps: more than 10 applications published on the Play Store.",
      },
      {
        period: "Since Oct 2023",
        role: "App, software and web developer",
        org: "Ola-Chris Market · Parakou",
        text: "Inventory software, mobile e-commerce app, e-commerce website with MTN payment, and supermarket promotion.",
      },
      {
        period: "2023 – 2024",
        role: "Developer — member management",
        org: "MEF Church · Lokossa",
        text: "Built member-management software for the church.",
      },
    ],
    otherRolesTitle: "Other roles",
    otherRoles: [
      "Community Manager — M’VADO, Comè (since Aug 2024)",
      "Community Manager — Institut Universitaire Les Cours Sonou Caboma (since Jun 2024)",
    ],
    projectsTitle: "Work",
    projectsKicker: "Selected delivery",
    filters: [
      { id: "all", label: "All" },
      { id: "clients", label: "Clients" },
      { id: "ai", label: "Data & AI" },
      { id: "labs", label: "Initiatives" },
    ],
    projectLinkCta: "View project",
    projects: [
      {
        id: "mirheTv",
        cat: "clients",
        tag: "TV / Web",
        title: "Mirhe TV broadcasting platform",
        text: "24/7 TV broadcasting platform built for Mirhe TV.",
      },
      {
        id: "caisseOlaChris",
        cat: "clients",
        tag: "Business software",
        title: "POS & standardized invoices",
        text: "Checkout software for Ola-Chris Market: warehouse and shelf stock, sales with standardized invoices, periodic reports.",
      },
      {
        id: "patientsArbreDeVie",
        cat: "clients",
        tag: "Health",
        title: "Internal patient management",
        text: "Site for Arbre de Vie medical imaging center: internal follow-up and remote access to test results.",
      },
      {
        id: "ramaFinance",
        cat: "clients",
        tag: "Finance",
        title: "Rama Finance operations",
        text: "Management software covering each department of the company.",
      },
      {
        id: "pretsExcellys",
        cat: "clients",
        tag: "Mobile",
        title: "Excellys Academy loans",
        text: "Mobile app to manage loans, pay installments, and follow the repayment calendar from the phone.",
      },
      {
        id: "recueilChants",
        cat: "clients",
        tag: "Mobile",
        title: "Song collection app",
        text: "Chantre Uni app: hymns, praise songs, and special songs, with search, favorites, and audio playback.",
      },
      {
        id: "ecommerceOlaChris",
        cat: "clients",
        tag: "E-commerce",
        title: "Ola-Chris Market digital",
        text: "Inventory, mobile ordering and delivery, e-commerce website with MTN payment API.",
      },
      {
        id: "logeMoi",
        cat: "clients",
        tag: "Mobile · Real estate",
        title: "Loge Moi",
        text: "App for finding and renting rooms, plots, and other properties: listings, map, messaging, and booking.",
      },
      {
        id: "arnosShop",
        cat: "clients",
        tag: "Mobile · E-commerce",
        title: "ArnoS Shop",
        text: "Shopping app for electronic parts, network cables, and computer hardware.",
      },
      {
        id: "healthbook",
        cat: "clients",
        tag: "Mobile · Health",
        title: "Healthbook",
        text: "Emergency app: one-click SOS call and automatic location sharing with the call center.",
      },
      {
        id: "shalomEspaceVert",
        cat: "clients",
        tag: "Website",
        title: "SHALOM ESPACE VERT",
        text: "Showcase website for a company working in environment, construction, real estate, and general services.",
      },
      {
        id: "shybTp",
        cat: "clients",
        tag: "Website",
        title: "SHYB-TP",
        text: "Website for a hydraulics and construction company: boreholes, water towers, networks, and civil works.",
      },
      {
        id: "ticketchap",
        cat: "clients",
        tag: "Ticketing",
        title: "Ticketchap",
        text: "Online ticketing: ticket purchase, Mobile Money or card payment, and QR ticket delivery.",
      },
      {
        id: "windoTravel",
        cat: "clients",
        tag: "Website",
        title: "Windo Travel",
        text: "Travel agency website for West Africa, with tours in Benin and the region.",
      },
      {
        id: "bethelShop",
        cat: "labs",
        tag: "Mobile · E-commerce",
        title: "Bethel Shop",
        text: "Online shopping app: catalog, cart, orders, favorites, and purchase tracking.",
      },
      {
        id: "kcin",
        cat: "labs",
        tag: "Mobile · Education",
        title: "K-CIN",
        text: "University communication app: information, timetables, and notifications targeted to the right audience.",
      },
      {
        id: "agriConnect",
        cat: "ai",
        tag: "1st place · Togo 2026",
        title: "AgriConnect",
        text: "Platform connecting farmers and buyers to reduce losses. ESIG TECH ARENA 2026.",
      },
      {
        id: "secondLook",
        cat: "ai",
        tag: "Health · Computer Vision",
        title: "SecondLook",
        text: "RadioAssist + RiskCare: support for chest X-ray analysis. Connected Medical Technologies Hackathon, Laâyoune 2026, team lead. Python, Flutter.",
      },
      {
        id: "cyberSentinel",
        cat: "ai",
        tag: "Cybersecurity · NLP",
        title: "CyberSentinel AI",
        text: "Classification of malicious messages (phishing, scam, spam) with a clear explanation, in a West African Mobile Money context. AI4Youth 2026.",
      },
      {
        id: "agriPhare",
        cat: "ai",
        tag: "Agritech · frugal AI",
        title: "AgriPhare / GRENIA",
        text: "Crop advice and post-harvest value: sowing, storage, selling window. AgriChallenge UM6P, AubeIA Africa / BAIC 2026.",
      },
      {
        id: "labAi",
        cat: "ai",
        tag: "EdTech",
        title: "LabAI",
        text: "Virtual lab: hypotheses, parameters, animations, and AI tutoring. CADev / Systalink Challenge 2026.",
      },
      {
        id: "agroclimaCiviscope",
        cat: "ai",
        tag: "Decision support",
        title: "AGROCLIMA & CIVISCOPE",
        text: "Two decision-support systems: one for farmers, one to speed up public decision-making. DSI Award 2026.",
      },
      {
        id: "eveilEnfant",
        cat: "labs",
        tag: "EdTech",
        title: "Éveil de l’Enfant",
        text: "Venture making science concrete: workshops, local teaching materials, school partnerships, and science challenges.",
      },
      {
        id: "predictionPrix",
        cat: "ai",
        tag: "Kaggle · Data science",
        title: "Price prediction",
        text: "Cleaning, exploratory analysis, and model comparison; random forest around 5.5% MAPE. Kin Data Challenge 2026.",
      },
    ],
    awardsTitle: "Hackathons & awards",
    awardsKicker: "Competitions",
    awards: [
      {
        title: "AgriConnect",
        meta: "ESIG TECH ARENA 2026, Togo · 1st place",
      },
      {
        title: "SecondLook (RadioAssist + RiskCare)",
        meta: "Connected Medical Technologies Hackathon, Laâyoune, Morocco, 2026 · Team lead",
      },
      {
        title: "CyberSentinel AI",
        meta: "AI4Youth 2026 Hackathon (Neuractif)",
      },
      {
        title: "AgriPhare / GRENIA",
        meta: "AgriChallenge UM6P · AubeIA Africa / BAIC · 2026",
      },
      {
        title: "LabAI",
        meta: "CADev / Systalink Challenge · 2026",
      },
      {
        title: "AGROCLIMA and CIVISCOPE",
        meta: "DSI Award 2026",
      },
      {
        title: "KAPACIA — microcredit scoring",
        meta: "CIF Hackathon",
      },
      {
        title: "Price prediction",
        meta: "Kin Data Challenge 2026 — Kaggle",
      },
    ],
    eduTitle: "Education",
    eduKicker: "Degrees & certificates",
    education: [
      {
        period: "2026–2027",
        title: "Master 1 in Artificial Intelligence",
        place: "IFRI · Abomey-Calavi, Benin",
      },
      {
        period: "2022–2025",
        title: "Professional Bachelor’s in Computer Systems and Software",
        place: "Institut Universitaire Les Cours Sonou · National exam passed",
      },
      {
        period: "2021–2022",
        title: "Scientific Baccalaureate, Series C",
        place: "CEG 2 Lokossa",
      },
    ],
    internshipTitle: "Professional internship",
    internship:
      "TPAPY, Porto-Novo (Jul–Oct 2023): Flutter mobile apps, advanced PHP with MVC, Laravel e-commerce site with a payment API.",
    certsTitle: "OpenClassrooms",
    certs: [
      "Carry out a web penetration test (2025)",
      "Design your TCP/IP network (2025)",
      "Get started with Linux (2023)",
      "Learn the basics of Python (2022)",
      "Build your website with HTML5 and CSS3 (2022)",
      "Learn to program in C (2022)",
    ],
    contactTitle: "Contact",
    contactKicker: "Let’s work together",
    contactLead:
      "Available for a development engagement, a data / AI project, or a product to design. Write to me — I reply quickly.",
    contactEmail: "Email",
    contactPhone: "Phone",
    contactPlace: "Location",
    contactFormName: "Name",
    contactFormEmail: "Your email",
    contactFormMessage: "Message",
    contactSubmit: "Open email",
    contactNote: "The form opens your mail app with the message prefilled.",
    refsNote: "References available on request.",
    languagesTitle: "Languages",
    languages: ["French", "English"],
    cvProfile: "Profile",
    cvSkills: "Skills",
    cvExperience: "Professional experience",
    cvEducation: "Education",
    cvProjects: "Projects",
    cvAwards: "Hackathons and competitions",
    cvLinks: "Links",
    cvMlLab: "ML lab",
    footer: "Built to deploy on Vercel.",
  },
} as const;
