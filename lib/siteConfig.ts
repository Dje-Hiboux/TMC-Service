export const siteConfig = {
  name: "TMC Service",
  slogan: "Du sol à la cime",
  tagline: "Taille, Maintenance & Coupe",
  description: "Expert en élagage, abattage, entretien de jardins et aménagement paysager en Ile de France. Intervention rapide, devis gratuit, entreprise assurée.",
  zone: "Région parisienne – Yvelines (78)",
  phone: "+33 6 25 40 04 91",
  email: "tmcgeneralservice@gmail.com",
  address: "Yvelines, Île-de-France",
  siret: "929 279 768 000 14",

  // Informations légales affichées sur /mentions-legales.
  // TODO : remplacer chaque "[À compléter]" avant la mise en ligne.
  legal: {
    companyName: "TMC Service",
    legalForm: "[À compléter : forme juridique, ex. EI, SASU, SARL]",
    headOffice: "[À compléter : adresse du siège social]",
    publicationDirector: "[À compléter : nom du responsable de la publication]",
    vatNumber: "[À compléter : n° de TVA intracommunautaire, ou « TVA non applicable, art. 293 B du CGI »]",
    host: {
      name: "Netlify, Inc.",
      address: "San Francisco, Californie, États-Unis",
      website: "https://www.netlify.com"
    },
    dataRetention: "3 ans à compter de notre dernier échange"
  },

  interventionZone: {
    department: "Yvelines (78)",
    region: "Région parisienne",
    cities: [
      "Versailles",
      "Saint-Germain-en-Laye",
      "Rambouillet",
      "Mantes-la-Jolie",
      "Poissy",
      "Plaisir",
      "Les Mureaux",
      "Montigny-le-Bretonneux",
      "Conflans-Sainte-Honorine",
      "Houilles",
      "Sartrouville",
      "Chatou",
      "Le Chesnay-Rocquencourt",
      "Vélizy-Villacoublay",
      "Trappes"
    ]
  },

  services: [
    {
      id: "elagage-abattage",
      title: "Élagage & Abattage",
      shortDescription: "Taille et abattage d'arbres en toute sécurité",
      icon: "TreePine",
      url: "/services/elagage-abattage"
    },
    {
      id: "entretien-jardins",
      title: "Entretien de Jardins",
      shortDescription: "Votre jardin comme une 5ᵉ pièce à vivre",
      icon: "Sprout",
      url: "/services/entretien-jardins"
    },
    {
      id: "creation-paysagere",
      title: "Création Paysagère",
      shortDescription: "Terrasses, allées et aménagements sur-mesure",
      icon: "Fence",
      url: "/services/creation-paysagere"
    },
    {
      id: "terrassement-vrd",
      title: "Terrassement & VRD",
      shortDescription: "Voirie, réseaux et préparation de terrain",
      icon: "Construction",
      url: "/services/terrassement-vrd"
    }
  ],

  features: [
    "Intervention rapide",
    "Devis gratuit",
    "Entreprise assurée",
    "Chantier propre"
  ],

  seo: {
    keywords: [
      // Élagage et abattage
      "élagage 78",
      "élagage Yvelines",
      "élagage région parisienne",
      "élagage Île-de-France",
      "abattage arbre 78",
      "abattage arbre Yvelines",
      "abattage arbre région parisienne",
      "élagueur Yvelines",
      "élagueur professionnel 78",
      "taille arbre Yvelines",
      "dessouchage 78",
      "rognage souche 78",
      "élagage Versailles",
      "abattage Saint-Germain-en-Laye",
      
      // Entretien jardins
      "entretien jardin 78",
      "entretien jardin Yvelines",
      "entretien jardin région parisienne",
      "entretien espaces verts Yvelines",
      "entretien espaces verts Île-de-France",
      "jardinier Yvelines",
      "jardinier 78",
      "tonte pelouse Yvelines",
      "taille haie 78",
      "entretien jardin Versailles",
      
      // Création paysagère
      "création paysagère 78",
      "création paysagère Yvelines",
      "paysagiste Yvelines",
      "paysagiste 78",
      "aménagement extérieur Yvelines",
      "aménagement jardin 78",
      "terrasse béton 78",
      "terrasse Yvelines",
      "allée enrobé 78",
      "allée pavés 78",
      "aménagement paysager région parisienne",
      
      // Terrassement et VRD
      "terrassement 78",
      "terrassement Yvelines",
      "terrassement région parisienne",
      "VRD 78",
      "VRD Yvelines",
      "voirie réseau divers Yvelines",
      "travaux VRD Île-de-France",
      "préparation terrain 78",
      "décaissement terrain Yvelines",
      
      // Localisations
      "services jardins Yvelines",
      "élagage Versailles",
      "jardinier Versailles",
      "paysagiste région parisienne",
      "entretien jardin Île-de-France"
    ]
  }
};

export const navLinks = [
  { name: "Accueil", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" }
];

export const faqData = [
  {
    question: "Intervenez-vous pour l'élagage d'arbres en hauteur en Ile de France ?",
    answer: "Oui, nous réalisons l'élagage et l'abattage d'arbres de toutes hauteurs en Ile de France et particulièrement dans les Yvelines (78). Nos élagueurs certifiés utilisent des techniques de grimpe et du matériel professionnel pour intervenir en toute sécurité, même dans des zones difficiles d'accès."
  },
  {
    question: "Proposez-vous un service de dessouchage après abattage ?",
    answer: "Oui, nous proposons le dessouchage par rognage mécanique. Cette technique écologique transforme la souche en copeaux qui se mélangent à la terre, sans abîmer votre terrain. Le résultat est propre et vous pouvez réutiliser l'espace immédiatement."
  },
  {
    question: "Quels sont vos délais d'intervention pour l'entretien de jardin ?",
    answer: "Nous proposons des interventions rapides selon vos besoins. Pour un entretien régulier, nous établissons un planning personnalisé. Pour une intervention ponctuelle, nous nous adaptons à vos disponibilités avec des délais courts."
  },
  {
    question: "Êtes-vous assurés et certifiés ?",
    answer: "Oui, TMC Service est une entreprise assurée avec toutes les certifications nécessaires. Nous respectons les normes de sécurité les plus strictes et utilisons des équipements de protection individuelle (EPI) sur tous nos chantiers."
  },
  {
    question: "Que faites-vous des déchets verts après l'intervention ?",
    answer: "Nous évacuons systématiquement tous les déchets verts et branchages de votre terrain. Nous laissons votre chantier propre et rangé après chaque intervention. Les déchets sont traités dans le respect de l'environnement."
  },
  {
    question: "Quelles villes desservez-vous ?",
    answer: "Nous intervenons dans toute la région parisienne et dans les Yvelines (78) : Versailles, Saint-Germain-en-Laye, Rambouillet, Mantes-la-Jolie, Poissy, Plaisir, et toutes les communes environnantes. N'hésitez pas à nous contacter pour vérifier notre zone d'intervention."
  }
];
