const projects = [
  {
    id: "restoflow", title: "RestoFlow", categories: ["web"], year: "2026", kind: "TEMPLATE WEB · FAST-FOOD", status: { fr: "V2 · DÉMONSTRATION COMMERCIALE", en: "V2 · COMMERCIAL DEMO" },
    image: "assets/projects/restoflow-current/home-desktop.png", alt: "Accueil actuel de RestoFlow avec le prix courant du Double Cheese Burger", tags: ["React 19", "Django REST", "PostgreSQL", "WhatsApp"], accent: "#d9aa62", mark: "RF",
    links: { github: "https://github.com/ELKHRAIFI-MOHAMMED/resto", demo: "https://resto-n9s8.vercel.app/" },
    fr: "V2 d’une solution de commande personnalisable pour restaurants : menu trilingue, offres à composer, codes promo et commandes WhatsApp, avec administration et application livreur.",
    en: "Version 2 of a customizable restaurant ordering solution, with a trilingual menu, build-your-own offers, promo codes, WhatsApp orders, an admin area, and a courier app.",
    extraFr: "RestoFlow évolue en démonstration commerciale réutilisable : chaque restaurant configure son identité visuelle, son accueil et son référencement, puis déploie sa propre instance. La V2 ajoute un tableau de bord avec périodes et indicateurs, l’import de menus Excel/CSV et la création de QR codes imprimables. En mode démo, les commandes sont fictives et WhatsApp est simulé.",
    extraEn: "RestoFlow is now a reusable commercial demo: each restaurant can configure its branding, homepage, and SEO, then deploy its own instance. V2 adds a date-range analytics dashboard, Excel/CSV menu import, and printable menu QR codes. Demo orders are fictional and WhatsApp is simulated.",
    benefits: {
      fr: [
        "Tableau de bord avec chiffres du jour, périodes personnalisées, panier moyen, répartition livraison/retrait et graphiques.",
        "Codes promo fixes ou en pourcentage, avec minimum d’achat, dates et limites d’utilisation ; réductions calculées côté serveur.",
        "Import de menus Excel/CSV avec aperçu, détection des erreurs et doublons avant validation.",
        "QR code du menu téléchargeable en PNG/SVG et carte de table A6 imprimable, en trois langues.",
        "Identité, couleurs, page d’accueil et SEO configurables ; menu et prix gérés depuis l’administration.",
        "Offres composables, commandes WhatsApp, suivi des statuts, affectation manuelle ou automatique des livreurs par zone et application dédiée.",
        "Parcours responsive en français, arabe (RTL) et anglais, avec thèmes clair et sombre."
      ],
      en: [
        "Dashboard with today's figures, custom date ranges, average basket, delivery/pickup split, and charts.",
        "Fixed-amount or percentage promo codes with minimum spend, dates, and usage limits; discounts are calculated server-side.",
        "Import Excel/CSV menus with a preview and error and duplicate checks before applying changes.",
        "Downloadable menu QR codes in PNG/SVG and a printable A6 table card, in three languages.",
        "Configurable branding, colours, homepage, and SEO; manage menu and prices from the admin area.",
        "Build-your-own offers, WhatsApp order hand-off, order tracking, manual or automatic courier assignment by zone, and a dedicated courier app.",
        "Responsive French, Arabic (RTL), and English experience, with light and dark themes."
      ]
    },
    galleryImages: [
      { src: "assets/projects/restoflow-current/home-mobile.png", alt: "Accueil RestoFlow dans sa version mobile actuelle" },
      { src: "assets/projects/restoflow-current/menu-desktop.png", alt: "Carte actuelle du restaurant avec catégories et offres" },
      { src: "assets/projects/restoflow-current/product-desktop.png", alt: "Fiche actuelle du Double Cheese Burger avec ses options" },
      { src: "assets/projects/restoflow-current/offer-desktop.png", alt: "Composition d’une offre dans la version actuelle" },
      { src: "assets/projects/restoflow-current/cart-desktop.png", alt: "Panier actuel avec articles et prix du menu de démonstration" },
      { src: "assets/projects/restoflow-current/checkout-coupon-mobile.png", alt: "Commande mobile avec le code promo BIENVENUE appliqué" }
    ],
    demoNote: { fr: "Captures prises le 18 décembre 2026 sur la version actuelle de l’application locale et son API de démonstration. Restaurant, menu et commandes sont fictifs ; aucun message WhatsApp n’est envoyé.", en: "Screenshots captured on December 18, 2026 from the current local app and its demo API. The restaurant, menu, and orders are fictional; no WhatsApp messages are sent." }
  },
  {
    id: "m04", title: "m04.shop", categories: ["web"], year: "2026", kind: "BOUTIQUE E-COMMERCE · ACCESSOIRES HIGH-TECH", status: { fr: "MARQUE MAROCAINE · COMMERCE EN LIGNE", en: "MOROCCAN BRAND · ONLINE STORE" },
    image: "assets/projects/m04-shop/07-accueil-fr.png", alt: "m04.shop French homepage on desktop", tags: ["Next.js 16", "React 19", "Laravel 12", "Sanctum", "MySQL", "Meta/Facebook Pixel", "Ozone Express"], accent: "#43b8e9", mark: "m4",
    links: { demo: "https://m04.shop" },
    fr: "Boutique e-commerce responsive dédiée aux accessoires high-tech, reliée à un panneau d’administration et à une API métier.",
    en: "A responsive e-commerce store for tech accessories, connected to an administration panel and a custom business API.",
    extraFr: "Le storefront propose un catalogue filtrable, des fiches produit avec variantes, un panier et une commande directe avec paiement à la livraison. Le back-office gère les produits, stocks, offres, contenus et commandes. Des comptes individuels pour les agents de confirmation permettent l’attribution automatique ou manuelle des commandes et le suivi de la performance de chaque agent. Les pixels Meta/Facebook suivent les événements e-commerce et les campagnes. Le flux logistique automatise la préparation et l’envoi groupé des commandes confirmées vers Ozone Express, puis le suivi des colis.",
    extraEn: "The storefront offers a filterable catalogue, product variants, a cart, and direct cash-on-delivery checkout. The admin panel manages products, stock, offers, content, and orders. Individual confirmation-agent accounts support automatic or manual order assignment and per-agent performance tracking. Meta/Facebook Pixels track e-commerce events and campaigns. The shipping workflow automates preparation and batch dispatch of confirmed orders to Ozone Express, then tracks parcels.",
    benefits: {
      fr: [
        "Boutique responsive en français et en arabe, avec prise en charge du RTL.",
        "Catalogue avec recherche, catégories, variantes de produits et offres sur plusieurs quantités.",
        "Panier et commande directe avec contrôle du stock, récapitulatif des prix et confirmation.",
        "Administration sécurisée pour gérer produits, variantes, images, offres, pages et commandes.",
        "Comptes individuels pour les agents de confirmation, attribution automatique ou manuelle et suivi de leur performance.",
        "Pixels Meta/Facebook pour suivre les événements e-commerce et les campagnes.",
        "Envoi automatisé par lot des commandes confirmées à Ozone Express, bons de livraison et suivi des colis."
      ],
      en: [
        "Responsive French and Arabic storefront, including RTL support.",
        "Catalogue with search, categories, product variants, and multi-quantity offers.",
        "Cart and direct checkout with stock validation, price summary, and confirmation.",
        "Secure admin tools for products, variants, images, offers, pages, and orders.",
        "Individual confirmation-agent accounts, automatic or manual assignment, and per-agent performance tracking.",
        "Meta/Facebook Pixels for e-commerce event and campaign tracking.",
        "Automated batch dispatch of confirmed orders to Ozone Express, with delivery notes and parcel tracking."
      ]
    },
    galleryImages: [
      { src: "assets/projects/m04-shop/07-accueil-fr.png", alt: "m04.shop French home page on desktop" },
      { src: "assets/projects/m04-shop/01-panier.png", alt: "Shopping cart and cash-on-delivery checkout" },
      { src: "assets/projects/m04-shop/06-offres.png", alt: "Product promotions and multi-item offers" },
      { src: "assets/projects/m04-shop/04-meilleures-ventes.png", alt: "Best-selling products and purchase actions" },
      { src: "assets/projects/m04-shop/05-categories.png", alt: "Product category browsing" },
      { src: "assets/projects/m04-shop/02-questions-frequentes.png", alt: "Customer FAQ page" },
      { src: "assets/projects/m04-shop/03-retours-clients.png", alt: "Customer feedback section" },
      { src: "assets/projects/m04-shop/08-admin-login-redacted.png", alt: "Admin sign-in screen with credentials blurred" },
      { src: "assets/projects/m04-shop/09-dashboard.png", alt: "Admin dashboard with sales and traffic metrics" },
      { src: "assets/projects/m04-shop/10-confirmation-redacted.png", alt: "Order confirmation workspace with customer details and order dates blurred" }
    ],
  },
  {
    id: "ensemblelink", title: "SolidarLink", categories: ["web"], year: "2026", kind: "PLATEFORME WEB · BÉNÉVOLAT", status: { fr: "DÉMO LOCALE · DONNÉES FICTIVES", en: "LOCAL DEMO · FICTIONAL DATA" },
    image: "assets/projects/ensemblelink/01-accueil-desktop.png", alt: "Accueil d’EnsembleLink exécuté en local", tags: ["Next.js 16", "React 19", "Django REST", "Channels", "JWT", "MySQL / PostgreSQL"], accent: "#eea56c", mark: "EL",
    links: { github: "https://github.com/ELKHRAIFI-MOHAMMED/ensemblelink", demo: "https://ensemblelink.vercel.app/" },
    fr: "Plateforme de bénévolat qui relie citoyens et associations : recherche de missions et d’activités locales, candidatures, coordination et reconnaissance de l’engagement.",
    en: "A volunteering platform connecting people and nonprofits through local opportunities, applications, coordination, and recognition of volunteer contributions.",
    extraFr: "Le frontend Next.js et React consomme une API Django REST protégée par JWT. Django Channels expose les WebSockets pour les échanges en direct; le frontend prévoit aussi un rafraîchissement périodique lorsque l’URL WebSocket n’est pas configurée.",
    extraEn: "The Next.js and React frontend consumes a JWT-protected Django REST API. Django Channels exposes WebSockets for live messaging; the frontend also supports periodic refresh when no WebSocket URL is configured.",
    benefits: {
      fr: [
        "Recherche de missions par mot-clé, ville, pays, cause et type, avec affichage en liste ou sur carte et filtre de proximité.",
        "Plusieurs formats : bénévolat, événements, collectes de dons et activités créées entre citoyens.",
        "Comptes et espaces adaptés aux bénévoles et aux associations; les associations peuvent être vérifiées avant de publier.",
        "Candidatures avec approbation ou inscription automatique, gestion des places, notifications et groupes de discussion liés aux missions.",
        "Pointage par QR code, suivi des heures, attestations PDF, badges et avis réciproques après les activités.",
        "Parcours international avec horaires locaux, données de démonstration pour le Maroc, la France, le Royaume-Uni, les États-Unis et le Canada."
      ],
      en: [
        "Search opportunities by keyword, city, country, cause, and type, with list or map views and a nearby filter.",
        "Multiple formats: volunteering, events, donation drives, and activities organized by citizens.",
        "Separate volunteer and nonprofit accounts; nonprofits can be verified before publishing opportunities.",
        "Applications with approval or automatic acceptance, capacity management, notifications, and mission-linked discussion groups.",
        "QR attendance, volunteer-hour tracking, PDF certificates, badges, and mutual reviews after activities.",
        "International journeys with local time zones and demo data for Morocco, France, the UK, the US, and Canada."
      ]
    },
    galleryImages: [
      { src: "assets/projects/ensemblelink/01-accueil-desktop.png", alt: "Page d’accueil EnsembleLink sur ordinateur" },
      { src: "assets/projects/ensemblelink/02-missions-desktop.png", alt: "Catalogue filtrable des missions solidaires" },
      { src: "assets/projects/ensemblelink/03-detail-mission.png", alt: "Détail d’une mission avec organisateur, date, lieu et inscription" },
      { src: "assets/projects/ensemblelink/04-associations.png", alt: "Annuaire des associations avec filtres par pays et avis" },
      { src: "assets/projects/ensemblelink/05-missions-mobile.png", alt: "Catalogue des missions adapté au mobile" },
      { src: "assets/projects/ensemblelink/06-inscription.png", alt: "Choix de création d’un compte bénévole ou association" }
    ],
    demoNote: {
      fr: "Captures de l’application lancée en local avec les données fictives du seed de démonstration. La copie utilise une base SQLite isolée; le projet prévoit MySQL ou PostgreSQL. L’URL WebSocket n’étant pas configurée pour cette démo, l’interface utilise son rafraîchissement périodique. Les tuiles de la carte nécessitent un service externe.",
      en: "Screenshots from the app running locally with fictional seed data. The isolated copy uses SQLite; the project supports MySQL or PostgreSQL. Since no WebSocket URL is configured for this demo, the interface uses its periodic refresh fallback. Map tiles require an external service."
    }
  },
  {
    id: "marches", title: "Marchés Publics · SaaS", categories: ["web", "mobile"], year: "2026", kind: "PLATEFORME SAAS · MARCHÉS PUBLICS", status: { fr: "APPLICATION WEB & MOBILE", en: "WEB & MOBILE APPLICATION" },
    image: "assets/projects/marches-public/web-public-redacted.png", alt: "Interface web de la plateforme SaaS Marchés Publics", tags: ["React 18", "Vite", "Django REST", "Express.js", "MySQL", "Celery", "Redis", "Expo", "React Native", "TypeScript", "Node.js", "Playwright", "Gemini API"], accent: "#77a9f5", mark: "MP",
    fr: "Plateforme SaaS d’analyse des marchés publics au Maroc. Elle aide les entreprises à repérer les appels d’offres pertinents, organiser les échéances et préparer leurs dossiers de candidature sur le web et le mobile.",
    en: "A SaaS platform for analyzing public tenders in Morocco. It helps businesses find relevant opportunities, manage deadlines, and prepare applications on web and mobile.",
    extraFr: "Le périmètre comprend la recherche et le filtrage des marchés, les favoris, l’import et le téléchargement des DCE, l’analyse documentaire assistée par IA, les estimations de prix, les checklists, les dossiers de candidature et les tableaux de bord. Des services de scraping Node.js avec Express.js et Playwright collectent les informations publiques, téléchargent les DCE et alimentent les estimations. Les API Django REST relient les applications React et Expo ; Celery et Redis gèrent les tâches asynchrones. Les applications mobile et web sont prévues pour une mise en service le mois prochain.",
    extraEn: "Product scope includes tender search and filters, saved opportunities, DCE downloads or uploads, AI-assisted document analysis, price estimates, checklists, bid workspaces and dashboards. The platform also includes team roles and permissions, notifications, reports, subscriptions and an admin console. Django REST APIs serve React and Expo clients; Celery/Redis handles asynchronous work. Node.js/Express and Playwright support public portal collection and DCE downloads.",
    benefits: {
      fr: [
        "Centralise les opportunités, échéances, documents et actions de candidature dans un espace entreprise.",
        "Structure la préparation d’un dossier avec des listes de contrôle, des documents, des estimations et des rapports.",
        "Collecte les données publiques par des services de scraping Express.js et Playwright dédiés aux marchés, DCE et estimations.",
        "Prolonge les parcours web avec une application mobile React Native / Expo pour consulter les marchés, suivre les dossiers et retrouver les estimations.",
        "Sépare les espaces client, administrateur et superadministrateur avec des permissions dédiées.",
        "Prévoit une mise en service des versions mobile et web le mois prochain."
      ],
      en: [
        "Brings tender opportunities, deadlines, documents and bid tasks together in a company workspace.",
        "Structures bid preparation with checklists, document handling, estimates and reports.",
        "Collects public data through dedicated Express.js and Playwright scraping services for tenders, DCE documents and estimates.",
        "Extends web workflows with an Expo mobile app for tenders, applications and estimates.",
        "Separates client, administrator and super-administrator workspaces with dedicated permissions.",
        "Plans a public launch of the mobile and web versions next month."
      ]
    },
    links: { github: "https://github.com/ELKHRAIFI-MOHAMMED/marchepublic", githubMobile: "https://github.com/ELKHRAIFI-MOHAMMED/PMP_MOBILE" },
    galleryImages: [
      { src: "assets/projects/marches-public/mobile-aujourdhui.png", alt: "Écran Aujourd’hui avec échéances et dossiers en cours" },
      { src: "assets/projects/marches-public/mobile-marches.png", alt: "Liste et recherche des marchés publics" },
      { src: "assets/projects/marches-public/mobile-fiche-marche.png", alt: "Fiche détaillée d’un marché public" },
      { src: "assets/projects/marches-public/mobile-prix.png", alt: "Écran d’estimation des prix" },
      { src: "assets/projects/marches-public/mobile-rapport.png", alt: "Rapport d’activité et statistiques" },
      { src: "assets/projects/marches-public/mobile-abonnement.png", alt: "Gestion des quotas et de l’abonnement" },
      { src: "assets/projects/marches-public/mobile-conformite.png", alt: "Suivi de conformité" },
      { src: "assets/projects/marches-public/mobile-fiche-marche-sombre.png", alt: "Fiche de marché dans le thème sombre" }
    ],
    demoNote: {
      fr: "Les captures proviennent directement du dépôt de l’application mobile PMP. Elles présentent les écrans iOS / Android sans données réelles de client. La mise en service des versions mobile et web est prévue le mois prochain.",
      en: "Screenshots come directly from the PMP mobile application repository. They show iOS and Android screens without real client data. The mobile and web launch is planned for next month."
    }
  },
  {
    id: "railcast", title: "RailCast · IntelliRail", categories: ["data"], year: "2026", kind: "DATA SCIENCE · PRÉDICTION", status: { fr: "SIMULATEUR · DONNÉES SYNTHÉTIQUES", en: "SIMULATOR · SYNTHETIC DATA" },
    image: "assets/projects/railcast/01-simulateur.png", alt: "Simulateur RailCast avec un train approchant d’un passage à niveau", tags: ["Python", "Flask API", "scikit-learn", "NumPy", "Pandas", "Physics-informed ML"], accent: "#dc805f", mark: "RC",
    links: { github: "https://github.com/ELKHRAIFI-MOHAMMED/RailCast", demo: "https://railcast-iota.vercel.app/" },
    fr: "Prototype web qui simule l’approche d’un train, estime son temps d’arrivée à un passage à niveau et compare cette prédiction à la formule physique distance/vitesse.",
    en: "A web prototype that simulates an approaching train, estimates its arrival time at a level crossing, and compares the prediction with the distance/speed physics baseline.",
    extraFr: "L’API Flask accepte des mesures de distance horodatées ou un état distance/vitesse/accélération. Le modèle retenu corrige distance ÷ vitesse avec un HistGradientBoostingRegressor. Deux modèles quantiles et une calibration conforme produisent un intervalle à 90 %; la barrière simulée se ferme lorsque la borne basse passe sous 30 secondes.",
    extraEn: "The Flask API accepts timestamped distance readings or a distance/speed/acceleration state. The selected model corrects distance ÷ speed with an HistGradientBoostingRegressor. Two quantile models and conformal calibration produce a 90% interval; the simulated barrier closes when its lower bound falls below 30 seconds.",
    benefits: {
      fr: [
        "Simule trois comportements de train : vitesse constante, freinage et accélération; les curseurs règlent distance, vitesse et intensité.",
        "Estime la vitesse et l’accélération depuis des mesures de distance bruitées prises toutes les 0,5 seconde.",
        "Affiche le temps prédit, la formule distance/vitesse, l’intervalle à 90 % et l’état simulé de la barrière.",
        "Trace pendant le trajet le temps restant réel et prédit, l’intervalle, la formule physique et le seuil de fermeture.",
        "Compare sept approches par validation croisée groupée et par comportement du train, puis expose les métriques via l’API."
      ],
      en: [
        "Simulates constant speed, braking, and acceleration; sliders control distance, speed, and acceleration strength.",
        "Estimates speed and acceleration from noisy distance readings sampled every 0.5 seconds.",
        "Shows predicted arrival time, the distance/speed baseline, a 90% interval, and simulated barrier state.",
        "Plots actual and predicted time remaining, the interval, physics baseline, and warning threshold during the trip.",
        "Compares seven approaches with train-grouped cross-validation and behavior breakdowns, then exposes metrics through the API."
      ]
    },
    galleryImages: [
      { src: "assets/projects/railcast/01-simulateur.png", alt: "Interface et estimation du temps d’arrivée du train" },
      { src: "assets/projects/railcast/03-simulation-freinage.png", alt: "Simulation de freinage avec mesures du capteur et graphique en direct" },
      { src: "assets/projects/railcast/02-evaluation-du-modele.png", alt: "Comparaison du modèle, des références physiques et des métriques de test" },
      { src: "assets/projects/railcast/04-mobile.png", alt: "Simulateur RailCast adapté à un écran mobile" }
    ],
    demoNote: {
      fr: "Captures du simulateur Flask lancé en local avec le modèle fourni. Les 31 815 mesures proviennent de 800 trains simulés; le test final porte sur 160 trains simulés jamais vus. Le MAE observé est de 7,22 s contre 9,41 s pour distance ÷ vitesse, et l’intervalle annoncé à 90 % couvre 91,1 % des cas de test simulés. Ce prototype n’est pas relié à un capteur réel ni à une barrière physique; des données ferroviaires réelles sont nécessaires avant tout usage opérationnel.",
      en: "Screenshots from the Flask simulator running locally with the bundled model. Its 31,815 readings come from 800 simulated trains; the final test uses 160 held-out simulated trains. Test MAE is 7.22 s versus 9.41 s for distance ÷ speed, and the nominal 90% interval covers 91.1% of simulated test cases. This prototype is not connected to a real sensor or physical barrier; real railway data is required before operational use."
    }
  },
  {
    id: "docthub", title: "docTHub", categories: ["web"], year: "2026", kind: "PLATEFORME · ORIENTATION MÉDICALE", status: { fr: "DÉMO TECHNIQUE · DONNÉES MÉDICALES DE TEST", en: "TECHNICAL DEMO · SAMPLE MEDICAL DATA" },
    image: "assets/projects/docthub-home-local.png", alt: "Accueil de docTHub exécuté localement", tags: ["Laravel 10", "PHP 8.2", "React 19", "TypeScript", "MySQL / MariaDB", "Sanctum", "RTK Query", "Tailwind CSS 4", "i18next"], accent: "#73c8bd", mark: "dH",
    links: { github: "https://github.com/ELKHRAIFI-MOHAMMED/docTHub" },
    fr: "Plateforme web trilingue qui aide les patients à comprendre quelle spécialité consulter, puis à rechercher un médecin selon leurs besoins et leur localisation.",
    en: "A trilingual web platform that helps patients understand which specialty to consult, then find a doctor based on their needs and location.",
    extraFr: "Le front React 19 / TypeScript consomme une API REST Laravel 10. Le parcours combine carte corporelle interactive, questionnaire adaptatif et moteur d’orientation déterministe. L’administration gère médecins, catalogue, règles, relectures et indicateurs de qualité.",
    extraEn: "The React 19 / TypeScript frontend consumes a Laravel 10 REST API. The patient journey combines an interactive body map, an adaptive questionnaire, and a deterministic orientation engine. Admin tools manage doctors, the catalog, rules, reviews, and quality indicators.",
    benefits: {
      fr: [
        "Questionnaire progressif avec questions conditionnelles et reprise d’un parcours interrompu.",
        "Règles d’urgence évaluées en priorité ; les réponses déclenchent une alerte sans attendre la fin du questionnaire.",
        "Pistes possibles, spécialité suggérée et résumé du cas à copier ou imprimer pour un professionnel de santé.",
        "Recherche de médecins par pays, ville, spécialité, langue et tarif ; position précise demandée uniquement à la demande.",
        "Administration avec gestion des contenus, circuit de relecture, journal d’audit et indicateurs basés sur les retours patients.",
        "Interface française, anglaise et arabe, avec prise en charge du RTL et des parcours clavier."
      ],
      en: [
        "Progressive questionnaire with conditional questions and the ability to resume an interrupted assessment.",
        "Emergency rules run first; warning answers can interrupt the questionnaire immediately.",
        "Possible explanations, a suggested specialty, and a case summary patients can copy or print for a clinician.",
        "Doctor search by country, city, specialty, language, and fee; precise location is requested only on demand.",
        "Admin tools for content, review workflows, audit logs, and quality indicators based on patient feedback.",
        "French, English, and Arabic interface, including RTL support and keyboard-friendly journeys."
      ]
    },
    galleryImages: [
      { src: "assets/projects/docthub-body-map-local.png", alt: "Sélection des zones douloureuses sur la carte corporelle" },
      { src: "assets/projects/docthub-questionnaire-local.png", alt: "Questionnaire adaptatif pour la douleur thoracique" },
      { src: "assets/projects/docthub-doctors-local.png", alt: "Recherche de médecins de démonstration au Maroc" },
      { src: "assets/projects/docthub-results-local.png", alt: "Orientation, résumé du cas et avertissement sur les données de démonstration" },
      { src: "assets/projects/docthub-admin-local.png", alt: "Tableau de bord et catalogue d’administration" }
    ],
    demoNote: {
      fr: "Captures de l’application exécutée en local avec des données de démonstration. Les profils de médecins sont fictifs et le contenu médical de test n’est pas validé cliniquement. Une abstraction IA existe dans le code, mais aucun fournisseur médical n’est activé.",
      en: "Screenshots from the app running locally with demo data. Doctor profiles are fictional and sample medical content is not clinically validated. An AI abstraction exists in the code, but no medical provider is enabled."
    }
  },
];

const translations = {
  fr: {
    navWork:"Projets",navAbout:"À propos",navSkills:"Compétences",navServices:"Services",navContact:"Me contacter",available:"DISPONIBLE POUR DE NOUVELLES MISSIONS",
    heroTitle:'Je transforme<br />les idées en <span class="accent-text">produits utiles.</span>',heroDescription:"Développeur full stack freelance à Casablanca. Je conçois des applications web, des outils métier et des automatisations qui simplifient le quotidien.",seeWork:"Découvrir mes projets",letsTalk:"Parlons de votre idée",remoteReady:"COLLABORATION À DISTANCE",scrollHint:"FAITES DÉFILER POUR EXPLORER",
    selectedWork:"SÉLECTION DE PROJETS",workTitle:'Du concret,<br /><span class="muted-heading">du début à la livraison.</span>',workIntro:"Des produits web complets, des outils métier et des explorations data. Chaque projet répond à un besoin précis.",filterAll:"Tout",filterWeb:"Web & SaaS",filterData:"Data & IA",filterMobile:"Mobile",projectNote:"Les captures montrent les interfaces des projets. Certaines fonctions dépendent d'une configuration ou de services externes.",
    aboutLabel:"À PROPOS",aboutTitle:'Curieux par nature.<br /><span class="muted-heading">Rigoureux dans le code.</span>',aboutLead:"Je suis Mohamed, développeur full stack avec deux ans d’expérience et étudiant en cycle ingénieur en Big Data et intelligence artificielle.",aboutBody:"J’aime construire des outils qui rendent les processus plus simples : une plateforme métier claire, un parcours client fluide ou une automatisation bien pensée. Je travaille du besoin à l’interface, jusqu’à l’API et aux données.",years:"ANNÉES À CONSTRUIRE",languages:"LANGUES DE TRAVAIL",curiosity:"CURIOSITÉ TECHNIQUE",spoken:"LANGUES",native:"NATIVE",conversational:"CONVERSATIONNEL",
    toolkit:"COMPÉTENCES TECHNIQUES",stackTitle:"Les outils pour concrétiser vos idées.",stackIntro:"Mes compétences couvrent le développement full stack, les bases de données et l’automatisation.",skillLanguages:"01 / LANGAGES",skillFrontend:"02 / FRONTEND",skillBackend:"03 / BACKEND",skillDatabases:"04 / BASES DE DONNÉES",skillTools:"05 / OUTILS & AUTOMATISATION",basicLevel:"NOTIONS DE BASE",aiWorkflows:"Workflows IA",servicesLabel:"CE QUE JE FAIS",servicesTitle:'Un partenaire technique,<br /><span class="muted-heading">de l’idée au lancement.</span>',servicesIntro:"Je peux rejoindre un projet existant ou vous accompagner dans la création d’une nouvelle solution.",service1Title:"Applications web",service1Body:"Sites, plateformes SaaS et outils métier, avec une interface claire et une base technique solide.",service2Title:"Automatisation",service2Body:"Réduction des tâches répétitives et structuration de workflows adaptés à votre activité.",service3Title:"Data & IA appliquée",service3Body:"Prototypes, pipelines et fonctionnalités intelligentes construites autour d’un besoin concret.",
    contactLabel:"CONTACT",contactTitle:"Vous avez un projet<br />en tête",contactIntro:"Décrivez-moi votre idée. On pourra parler du besoin, du calendrier et de la meilleure façon d’avancer.",footerNote:"CONÇU AVEC SOIN À CASABLANCA",viewProject:"VOIR LE PROJET",close:"Fermer",more:"Détails du projet",openPreview:"OUVRIR L’APERÇU",count:"PROJETS",none:"Aucune capture d’écran fournie pour ce projet — aperçu graphique du projet." ,
  },
  en: {
    navWork:"Projects",navAbout:"About",navSkills:"Skills",navServices:"Services",navContact:"Get in touch",available:"AVAILABLE FOR NEW PROJECTS",
    heroTitle:'I turn ideas<br />into <span class="accent-text">useful products.</span>',heroDescription:"Full stack freelance developer based in Casablanca. I build web applications, business tools, and automations that make everyday work easier.",seeWork:"Explore my projects",letsTalk:"Let’s talk about your idea",remoteReady:"REMOTE COLLABORATION",scrollHint:"SCROLL TO EXPLORE",
    selectedWork:"SELECTED PROJECTS",workTitle:'Built with purpose,<br /><span class="muted-heading">from idea to delivery.</span>',workIntro:"Complete web products, business tools, and data explorations. Each project addresses a specific need.",filterAll:"All",filterWeb:"Web & SaaS",filterData:"Data & AI",filterMobile:"Mobile",projectNote:"Screenshots show project interfaces. Some features depend on configuration or external services.",
    aboutLabel:"ABOUT",aboutTitle:'Curious by nature.<br /><span class="muted-heading">Thoughtful in code.</span>',aboutLead:"I’m Mohamed, a full stack developer with two years of experience and an engineering student in Big Data and Artificial Intelligence.",aboutBody:"I enjoy building tools that simplify processes: a clear business platform, a smooth customer journey, or a well-designed automation. I work from the problem through the interface, API, and data.",years:"YEARS BUILDING",languages:"WORKING LANGUAGES",curiosity:"TECHNICAL CURIOSITY",spoken:"LANGUAGES",native:"NATIVE",conversational:"CONVERSATIONAL",
    toolkit:"TECHNICAL SKILLS",stackTitle:"The tools to bring ideas to life.",stackIntro:"My skills span full stack development, databases, and automation.",skillLanguages:"01 / LANGUAGES",skillFrontend:"02 / FRONTEND",skillBackend:"03 / BACKEND",skillDatabases:"04 / DATABASES",skillTools:"05 / TOOLS & AUTOMATION",basicLevel:"BASIC KNOWLEDGE",aiWorkflows:"AI workflows",servicesLabel:"WHAT I DO",servicesTitle:'A technical partner,<br /><span class="muted-heading">from idea to launch.</span>',servicesIntro:"I can join an existing project or help you build a new solution.",service1Title:"Web applications",service1Body:"Websites, SaaS platforms, and business tools with a clear interface and a solid technical foundation.",service2Title:"Automation",service2Body:"Reduce repetitive work and structure workflows around the way your business operates.",service3Title:"Applied data & AI",service3Body:"Prototypes, pipelines, and intelligent features built around a concrete need.",
    contactLabel:"CONTACT",contactTitle:"Have a project<br />in mind",contactIntro:"Tell me about your idea. We can talk through the need, timeline, and best way forward.",footerNote:"MADE WITH CARE IN CASABLANCA",viewProject:"VIEW PROJECT",close:"Close",more:"Project details",openPreview:"OPEN PREVIEW",count:"PROJECTS",none:"No project screenshot supplied — this is a graphic preview.",
  }
};

let language = localStorage.getItem("portfolio-language") || "fr";
const projectGrid = document.getElementById("projectGrid");
const dialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");
const esc = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderProjects(filter = "all") {
  const visible = projects.filter(p => filter === "all" || p.categories.includes(filter));
  projectGrid.innerHTML = visible.map((p, index) => {
    const title = esc(p.title);
    const description = esc(p[language]);
    const status = esc(typeof p.status === "string" ? p.status : p.status[language]);
    const visual = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy"><span class="visual-overlay"></span>`
      : `<div class="no-image" style="--visual-accent:${esc(p.accent)}"><span class="no-image-label">${esc(p.mark.slice(0,1))}<span>${esc(p.mark.slice(1))}</span></span><span class="no-image-caption">${esc(p.kind)} / ${language === "fr" ? "APERÇU GRAPHIQUE" : "GRAPHIC PREVIEW"}</span></div>`;
    const tags = p.tags.map(tag => `<span>${esc(tag)}</span>`).join("");
    return `<article class="project-card" data-categories="${p.categories.join(" ")}"><button class="project-visual" type="button" aria-label="${language === "fr" ? "Ouvrir les détails de" : "Open details for"} ${title}" data-project="${esc(p.id)}">${visual}<span class="view-label">${translations[language].viewProject} ↗</span></button><div class="project-card-top"><span class="project-category">${esc(p.kind)}</span><span class="project-year">${esc(p.year)}</span></div><div class="project-title-row"><h3>${title}</h3><button class="project-open" type="button" aria-label="${translations[language].viewProject}: ${title}" data-project="${esc(p.id)}">↗</button></div><p class="project-description">${description}</p><div class="project-tags">${tags}</div><span class="status-label ${/prototype|initialisation|démo|simul/i.test(status) ? "prototype" : ""}">${status}</span></article>`;
  }).join("");
  document.getElementById("projectCount").textContent = `${String(visible.length).padStart(2,"0")} ${translations[language].count}`;
}

function showProject(id) {
  const p = projects.find(item => item.id === id);
  if (!p) return;
  const title = esc(p.title);
  const picture = p.image ? `<img class="dialog-image" src="${esc(p.image)}" alt="${esc(p.alt)}">` : `<div class="dialog-image no-image" style="--visual-accent:${esc(p.accent)}"><span class="no-image-label">${esc(p.mark.slice(0,1))}<span>${esc(p.mark.slice(1))}</span></span></div>`;
  const galleries = p.galleryImages || (p.secondImage ? [{ src: p.secondImage, alt: `${p.title} — ${language === "fr" ? "interface supplémentaire" : "additional interface"}` }] : []);
  const gallery = galleries.length ? `<div class="dialog-gallery">${galleries.map(image => `<img src="${esc(image.src)}" alt="${esc(image.alt)}" loading="lazy">`).join("")}</div>` : "";
  const detail = language === "fr" ? p.extraFr : p.extraEn;
  const benefits = p.benefits?.[language] ? `<ul class="dialog-benefits">${p.benefits[language].map(item => `<li>${esc(item)}</li>`).join("")}</ul>` : "";
  const note = p.demoNote?.[language] ? `<p class="dialog-note">${esc(p.demoNote[language])}</p>` : "";
  const projectLinks = p.links ? `<div class="dialog-actions">${p.links.demo ? `<a class="button button-primary" href="${esc(p.links.demo)}" target="_blank" rel="noopener noreferrer">${language === "fr" ? "Voir le site en production" : "Visit the live website"}<span>↗</span></a>` : ""}${p.links.github ? `<a class="button ${p.links.demo || p.links.githubMobile ? "button-outline" : "button-primary"}" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">${language === "fr" ? "Explorer le code sur GitHub" : "Explore the code on GitHub"}<span>↗</span></a>` : ""}${p.links.githubMobile ? `<a class="button button-outline" href="${esc(p.links.githubMobile)}" target="_blank" rel="noopener noreferrer">${language === "fr" ? "Code de l’application mobile" : "Mobile app code"}<span>↗</span></a>` : ""}</div>` : "";
  dialogContent.innerHTML = `${picture}<div class="dialog-body"><span class="dialog-meta">${esc(p.kind)} · ${esc(p.year)}</span><h2>${title}</h2><p>${esc(p[language])}</p><p class="dialog-extra">${esc(detail)}</p>${benefits}<div class="project-tags">${p.tags.map(tag => `<span>${esc(tag)}</span>`).join("")}</div>${projectLinks}${note}</div>${gallery}`;
  if (!dialog.open) dialog.showModal();
}

function applyLanguage(next) {
  language = next;
  localStorage.setItem("portfolio-language", language);
  document.documentElement.lang = language;
  document.getElementById("langToggle").textContent = language === "fr" ? "EN" : "FR";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = translations[language][el.dataset.i18n];
    if (value) el.innerHTML = value;
  });
  renderProjects(document.querySelector(".filter-chip.active")?.dataset.filter || "all");
  if (dialog.open) {
    const active = dialogContent.querySelector("h2")?.textContent;
    const project = projects.find(p => p.title === active);
    if (project) showProject(project.id);
  }
}

document.getElementById("langToggle").addEventListener("click", () => applyLanguage(language === "fr" ? "en" : "fr"));
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  document.querySelector("meta[name='theme-color']").content = next === "dark" ? "#10110f" : "#f2f3ed";
  document.querySelector(".theme-icon").textContent = next === "dark" ? "☼" : "☾";
});
document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter-chip").forEach(item => item.classList.toggle("active", item === button));
  renderProjects(button.dataset.filter);
}));
projectGrid.addEventListener("click", event => {
  const target = event.target.closest("[data-project]");
  if (target) { event.preventDefault(); showProject(target.dataset.project); }
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && dialog.open) dialog.close(); });
document.getElementById("year").textContent = new Date().getFullYear();
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
document.querySelector(".theme-icon").textContent = document.documentElement.dataset.theme === "dark" ? "☼" : "☾";
applyLanguage(language);

