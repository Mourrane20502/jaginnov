import type { IconName } from '@/components/ui/Icon';
import type { FeatureItem, Milestone, NavItem, Stat } from '@/types/content';

export const fr = {
  a11y: {
    skipLink: 'Aller au contenu principal',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    breadcrumb: "Fil d'Ariane",
    loading: 'Chargement…',
  },

  nav: [
    { label: 'Accueil', to: '/', section: 'accueil' },
    { label: 'Produits', to: '/produits', section: 'produits' },
    { label: 'Réseau', to: '/#reseau', section: 'reseau' },
    { label: 'À propos', to: '/a-propos' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],
  headerCta: 'Demander un devis',

  seo: {
    home: {
      title: 'JAG INNOV | Exportateur de poissons pélagiques au Maroc',
      description:
        "JAG INNOV, exportateur marocain de poissons pélagiques : sardines, anchois, maquereau, chinchard. Qualité contrôlée et traçabilité totale jusqu'à la livraison.",
    },
    products: {
      title: 'Nos produits : sardines, anchois, maquereau et plus | JAG INNOV',
      description:
        "Découvrez nos poissons pélagiques et côtiers : sardines, anchois, sardinelles, maquereau, chinchard, bonite et mulet gris, exportés depuis le Maroc par JAG INNOV.",
    },
    about: {
      title: 'À propos de JAG INNOV | Exportateur halieutique à Temara',
      description:
        "Basée à Temara, JAG INNOV exporte des poissons pélagiques depuis le Maroc, la Mauritanie et le Sénégal. Découvrez notre histoire, nos valeurs et notre réseau.",
    },
    contact: {
      title: 'Contact et demande de devis | JAG INNOV',
      description:
        "Contactez JAG INNOV pour une demande de devis en poissons pélagiques : sardines, anchois, maquereau, chinchard. Réponse rapide de notre équipe commerciale.",
    },
    notFound: {
      title: 'Page introuvable | JAG INNOV',
      description:
        "La page demandée n'existe pas ou a été déplacée. Retrouvez les poissons pélagiques exportés par JAG INNOV depuis le Maroc, ou contactez notre équipe commerciale.",
    },
  },

  preloader: {
    label: 'JAG INNOV',
  },

  hero: {
    eyebrow: 'Siège au Maroc · Hubs en Mauritanie et au Sénégal',
    headline: "L'excellence halieutique au cœur de l'Atlantique",
    subtitle: 'Exportateur de poissons pélagiques de haute qualité. Traçabilité totale, de la pêche à la livraison.',
    primaryCta: 'Voir nos produits',
    secondaryCta: 'Demander un devis',
    scroll: 'Défiler vers la suite',
    imageAlt: "Bateaux de pêche naviguant sur l'océan Atlantique au coucher du soleil",
    collage: {
      main: "Flotte de pêche au large de l'Atlantique au coucher du soleil",
      fish: 'Sardines fraîches fraîchement débarquées',
      boat: 'Chalutier en mer, coque bleue et rouge',
    },
    chips: {
      zone: 'Zone FAO 34',
      zoneDetail: 'Atlantique Centre-Est',
      trace: 'Traçabilité totale',
      traceDetail: 'De la capture à la livraison',
      modes: 'Terre · Mer · Air',
    },
  },

  marquee: ['Sardines', 'Anchois', 'Sardinelle', 'Maquereau', 'Chinchard', 'Bonite', 'Mulet gris'],

  aboutIntro: {
    eyebrow: 'À propos de JAG INNOV',
    heading: 'Un acteur majeur du commerce international de poissons pélagiques',
    paragraphs: [
      'JAG INNOV est un exportateur spécialisé dans les poissons pélagiques de haute qualité. Ancrée au Maroc, carrefour stratégique du commerce mondial, notre société a bâti un réseau logistique et opérationnel d’envergure grâce à ses hubs en Mauritanie et au Sénégal.',
      'Nous connectons les richesses halieutiques de l’Atlantique aux marchés les plus exigeants de plus de 15 pays.',
    ],
    missionLabel: 'Notre mission',
    mission:
      'Connecter les richesses halieutiques des côtes atlantiques aux marchés internationaux, en garantissant une qualité irréprochable et une traçabilité totale.',
    cta: 'Découvrir notre histoire',
    imageAlt: 'Port de pêche de Rabat avec ses barques colorées au pied de la kasbah des Oudayas',
    badgeTitle: 'Siège au Maroc',
    badgeText: 'Temara, région de Rabat',
  },

  trust: {
    heading: 'JAG INNOV en chiffres',
    stats: [
      { value: 15, label: "ans d'expérience" },
      { value: 3, label: 'hubs opérationnels' },
      { value: 15, suffix: '+', label: 'pays desservis' },
    ] satisfies Stat[],
  },

  quality: {
    eyebrow: 'Maîtrise de la production et qualité',
    heading: 'La fraîcheur ne doit rien au hasard',
    intro: "Chez JAG INNOV, la qualité n'est pas une option, c'est notre moteur de production.",
    featured: {
      title: 'Qualité garantie',
      text: 'Grâce à nos hubs de proximité, nous réduisons le temps entre la capture et le conditionnement. Chaque lot subit des contrôles rigoureux conformes aux normes sanitaires internationales.',
      imageAlt: 'Sardines étêtées et éviscérées, conditionnées après contrôle qualité',
    },
    items: [
      {
        icon: 'route',
        title: 'Traçabilité complète',
        text: 'Chaque lot suivi de la capture à la livraison.',
      },
      {
        icon: 'leaf',
        title: 'Engagement durable',
        text: "Nous collaborons avec des partenaires respectueux des quotas de pêche et des cycles de reproduction pour préserver l'écosystème marin.",
      },
    ] satisfies FeatureItem[],
    logistics: {
      title: 'Logistique multimodale',
      text: "Terrestre, maritime et aérien depuis l'Afrique de l'Ouest vers le reste du monde.",
      modes: [
        { icon: 'truck', label: 'Terrestre' },
        { icon: 'ship', label: 'Maritime' },
        { icon: 'plane', label: 'Aérien' },
      ] satisfies { icon: IconName; label: string }[],
    },
    quote:
      'Nous ne vendons pas seulement du poisson, nous livrons une promesse de fraîcheur, soutenue par une infrastructure solide et une équipe engagée à bâtir des partenariats durables.',
  },

  productsPreview: {
    eyebrow: 'Nos produits',
    heading: "Sept espèces de l'Atlantique, sélectionnées avec soin",
    intro: 'Sélectionnés et congelés selon les standards les plus stricts pour préserver leur texture et leurs qualités nutritionnelles.',
    cardCta: 'En savoir plus',
    allProducts: 'Voir tous les produits',
    scrollHint: 'Faites défiler pour parcourir la sélection',
  },

  whyUs: {
    eyebrow: 'Pourquoi JAG INNOV',
    heading: 'Pourquoi nous faire confiance',
    intro:
      'Une connaissance fine de la filière, des équipes sur le terrain et une exigence constante : nos clients savent ce qu’ils reçoivent, et quand.',
    items: [
      {
        icon: 'award',
        title: 'Experts du secteur',
        text: "Le transport de produits périssables ne laisse pas de place à l'erreur. Nous maîtrisons l'exportation multimodale (terrestre, maritime et aérien) depuis l'Afrique de l'Ouest vers le reste du monde.",
      },
      {
        icon: 'map-pin',
        title: 'Présence locale',
        text: 'En employant des équipes dédiées au Maroc, en Mauritanie et au Sénégal, nous favorisons un savoir-faire local unique et une réactivité immédiate sur le terrain.',
      },
      {
        icon: 'graduation',
        title: 'Formation continue',
        text: 'Notre personnel est régulièrement formé aux nouvelles normes de sécurité alimentaire et aux techniques de conservation durable.',
      },
    ] satisfies FeatureItem[],
  },

  network: {
    eyebrow: 'Un axe stratégique',
    heading: 'Trois hubs le long de la côte atlantique',
    intro:
      'Nous connectons les zones de pêche les plus riches du monde (FAO 34) aux marchés globaux. Grâce à notre siège au Maroc et à nos hubs opérationnels en Mauritanie et au Sénégal, nous maîtrisons l’intégralité de la chaîne de valeur et sécurisons l’approvisionnement tout au long de l’année.',
    mapLabel: 'Carte simplifiée du Maroc, de la Mauritanie et du Sénégal avec les trois hubs JAG INNOV',
    ocean: 'Océan Atlantique',
  },

  testimonials: {
    eyebrow: 'Témoignages',
    heading: 'Ce que disent nos clients',
    pause: 'Mettre le défilement en pause',
    play: 'Reprendre le défilement',
    goTo: 'Afficher le témoignage',
    placeholderNote: 'Témoignage provisoire, à remplacer',
  },

  finalCta: {
    heading: 'Prêt à travailler avec nous ?',
    text: 'Parlez-nous de vos besoins en volumes, espèces et formats : notre équipe vous répond rapidement avec une offre adaptée.',
    cta: 'Demander un devis',
    secondary: 'Voir nos produits',
  },

  footer: {
    description:
      "JAG INNOV exporte des poissons pélagiques de haute qualité depuis le Maroc, la Mauritanie et le Sénégal, avec une traçabilité totale de la pêche à la livraison.",
    quickLinks: 'Liens rapides',
    productLinks: 'Nos produits',
    contact: 'Contact',
    copyright: (year: number) => `© ${year} JAG INNOV. Tous droits réservés.`,
  },

  productsPage: {
    title: 'Nos produits',
    intro: "Poissons pélagiques et côtiers de l'Atlantique, sélectionnés, triés et conditionnés pour l'export.",
    filterLabel: 'Filtrer par catégorie',
    count: (n: number) => (n > 1 ? `${n} produits` : `${n} produit`),
    ctaHeading: 'Vous ne trouvez pas votre espèce ?',
    ctaText: 'Dites-nous ce que vous recherchez : nous étudions chaque demande selon les saisons et les zones de pêche.',
  },

  product: {
    breadcrumbHome: 'Accueil',
    breadcrumbProducts: 'Produits',
    quoteCta: 'Demander un devis pour ce produit',
    otherProducts: 'Autres produits',
    specsHeading: 'Fiche technique',
    specs: {
      season: 'Saison',
      origin: 'Origine',
      formats: 'Formats',
      packaging: 'Conditionnement',
    },
    descriptionHeading: 'Présentation',
    nutritionHeading: 'Atouts nutritionnels',
    nutritionDisclaimer: 'Valeurs indicatives, à confirmer.',
    culinaryHeading: 'Usages culinaires',
    culinaryScrollLabel: 'Liste des usages culinaires, défilement horizontal',
    galleryHeading: 'Galerie',
    galleryOpen: "Agrandir l'image",
    galleryClose: 'Fermer la galerie',
    galleryPrev: 'Image précédente',
    galleryNext: 'Image suivante',
    galleryLabel: 'Galerie d’images en plein écran',
    packagingHeading: 'Conditionnement et formats',
    formatsLabel: 'Formats disponibles',
    packagingCaption: 'Conditionnements proposés',
    packagingColumns: ['Conditionnement', 'Poids net', 'Détails'],
    processHeading: 'De la pêche à la livraison',
    process: [
      { icon: 'fish', title: 'Capture', text: "Pêche dans les eaux de l'Atlantique, au plus près de nos hubs." },
      { icon: 'clipboard', title: 'Tri et contrôle', text: 'Tri par calibre et contrôle de fraîcheur dès le débarquement.' },
      { icon: 'snowflake', title: 'Congélation', text: 'Refroidissement ou congélation rapide pour préserver la qualité.' },
      { icon: 'ship', title: 'Expédition', text: "Chaîne du froid maîtrisée jusqu'à destination, par mer, route ou air." },
    ] satisfies FeatureItem[],
    relatedHeading: 'Produits similaires',
    prev: 'Produit précédent',
    next: 'Produit suivant',
    finalCtaHeading: (name: string) => `Demander un devis pour ${name}`,
    finalCtaText: 'Indiquez-nous vos volumes, formats et destination : nous revenons vers vous avec une proposition sur mesure.',
  },

  about: {
    title: 'À propos',
    intro: 'Une entreprise marocaine tournée vers l’Atlantique, au service des importateurs, distributeurs et industriels.',
    storyEyebrow: 'Notre histoire',
    storyHeading: 'Une passion pour la mer, une exigence d’exportateur',
    story: [
      "JAG INNOV est un acteur majeur du commerce international, spécialisé dans l'exportation de poissons pélagiques de haute qualité. Ancrée au Maroc, carrefour stratégique du commerce mondial, notre société a bâti un réseau logistique et opérationnel d'envergure en déployant des hubs performants en Mauritanie et au Sénégal.",
      'Notre engagement : offrir des produits contrôlés, une traçabilité complète et une logistique sans faille, de la pêche à la livraison.',
    ],
    storyImageAlt: 'Port de pêche de Rabat avec ses barques colorées au pied de la kasbah des Oudayas',
    missionHeading: 'Notre mission',
    mission:
      'Connecter les richesses halieutiques des côtes atlantiques aux marchés internationaux, en garantissant une qualité irréprochable et une traçabilité totale.',
    valuesHeading: 'Nos valeurs',
    values: [
      { icon: 'shield-check', title: 'Qualité', text: 'Aucun compromis sur la fraîcheur, le tri et la chaîne du froid.' },
      { icon: 'eye', title: 'Transparence', text: 'Des informations claires sur l’origine, les volumes et les délais.' },
      { icon: 'handshake', title: 'Engagement', text: 'Des relations durables avec nos clients et nos partenaires de pêche.' },
      { icon: 'map-pin', title: 'Proximité', text: 'Des équipes sur le terrain, au plus près des ports de débarquement.' },
    ] satisfies FeatureItem[],
    timelineHeading: 'Nos grandes étapes',
    // TODO: confirm with client (dates et intitulés réels)
    timeline: [
      { year: '2011', title: 'Premiers pas', text: 'Début de l’activité de négoce de poissons pélagiques au Maroc.' },
      { year: '2014', title: 'Premières exportations', text: 'Ouverture des premiers marchés en Afrique de l’Ouest.' },
      { year: '2017', title: 'Hub Mauritanie', text: 'Installation d’une équipe à Nouadhibou pour sécuriser l’approvisionnement.' },
      { year: '2020', title: 'Hub Sénégal', text: 'Création du hub logistique de Dakar pour la sous-région.' },
      { year: '2023', title: '15 pays desservis', text: 'Diversification des marchés en Afrique, en Europe et au Moyen-Orient.' },
      { year: '2026', title: 'Nouvelle étape', text: 'Lancement de la nouvelle identité digitale de JAG INNOV.' },
    ] satisfies Milestone[],
    hubsHeading: 'Nos hubs',
    certificationsHeading: 'Certifications',
  },

  contact: {
    title: 'Contact',
    intro: 'Une question, un besoin en volume ou une demande de devis ? Écrivez-nous, nous répondons rapidement.',
    formHeading: 'Demande de devis',
    detailsHeading: 'Nos coordonnées',
    email: 'E-mail',
    phone: 'Téléphone',
    address: 'Adresse',
    mapsLink: 'Voir sur Google Maps',
    mapsLinkLabel: 'Voir Temara, Maroc sur Google Maps (nouvel onglet)',
    hours: 'Réponse sous 24 à 48 heures ouvrées.',
  },

  form: {
    requiredNote: 'Les champs marqués d’un astérisque (*) sont obligatoires.',
    fields: {
      name: 'Nom complet',
      company: 'Société',
      email: 'Adresse e-mail',
      phone: 'Téléphone',
      species: 'Espèce souhaitée',
      quantity: 'Quantité estimée (ex. 20 tonnes / mois)',
      message: 'Votre message',
      privacy:
        "J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la loi 09-08 relative à la protection des données personnelles.",
    },
    otherSpecies: 'Autre',
    submit: 'Envoyer la demande',
    submitHint: 'Votre application e-mail s’ouvrira avec votre demande déjà rédigée : il ne vous restera qu’à l’envoyer.',
    mailSubject: (species: string, name: string) => `Demande de devis : ${species} (${name})`,
    mailIntro: 'Bonjour JAG INNOV,',
    errors: {
      nameRequired: 'Veuillez indiquer votre nom.',
      nameLength: 'Le nom doit contenir entre 2 et 100 caractères.',
      companyLength: 'Le nom de la société ne doit pas dépasser 120 caractères.',
      emailRequired: 'Veuillez indiquer votre adresse e-mail.',
      emailInvalid: 'Cette adresse e-mail ne semble pas valide.',
      phoneInvalid: 'Ce numéro de téléphone ne semble pas valide.',
      speciesRequired: 'Veuillez choisir une espèce.',
      quantityLength: 'La quantité ne doit pas dépasser 60 caractères.',
      messageRequired: 'Veuillez écrire un message.',
      messageLength: 'Le message doit contenir entre 10 et 2 000 caractères.',
      privacyRequired: 'Vous devez accepter le traitement de vos données pour envoyer le formulaire.',
      summary: 'Le formulaire contient des erreurs. Merci de vérifier les champs indiqués.',
    },
    successTitle: 'Votre demande est prête !',
    successText:
      "Votre application e-mail vient de s'ouvrir avec votre demande. Envoyez le message et notre équipe commerciale vous répondra dans les meilleurs délais. Rien ne s'est ouvert ? Écrivez-nous directement à sales@jaginnov.com.",
    sendAnother: 'Préparer une autre demande',
  },

  notFound: {
    title: 'Page introuvable',
    text: "La page que vous cherchez n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    products: 'Voir nos produits',
  },
};
