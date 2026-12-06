/**
 * Contenu éditable de la page CV.
 *
 * Remplacez les textes marqués `isPlaceholder: true` (ou les champs
 * « À préciser ») par les informations réelles — dates, établissements,
 * intitulés de postes, coordonnées, etc.
 */

export type CvContact = {
  fullName: string
  title: string
  email: string
  phone: string
  location: string
  links: { label: string; href: string }[]
  isPlaceholder?: boolean
}

export type CvEducationItem = {
  id: string
  degree: string
  institution: string
  period: string
  details: string
  isPlaceholder?: boolean
}

export type CvExperienceItem = {
  id: string
  role: string
  organization: string
  period: string
  description: string
  highlights: string[]
  isPlaceholder?: boolean
}

export type CvInterest = {
  id: string
  label: string
  detail: string
  isPlaceholder?: boolean
}

export type CvLanguage = {
  id: string
  language: string
  level: string
  isPlaceholder?: boolean
}

export type CvSkillGroup = {
  id: string
  category: string
  items: string[]
  isPlaceholder?: boolean
}

export type CvData = {
  contact: CvContact
  education: CvEducationItem[]
  experience: CvExperienceItem[]
  interests: CvInterest[]
  languages: CvLanguage[]
  skills: CvSkillGroup[]
}

export const cv: CvData = {
  contact: {
    fullName: 'Andrimamitiana Hilarry Harris',
    title: 'Doctorant en science des matériaux',
    // ÉDITABLE — coordonnées provisoires
    email: 'hilarry.harris@exemple.fr',
    phone: '+33 6 00 00 00 00',
    location: 'Nancy, France',
    links: [
      {
        label: 'ORCID (à renseigner)',
        href: 'https://orcid.org/',
      },
      {
        label: 'LinkedIn (à renseigner)',
        href: 'https://www.linkedin.com/',
      },
    ],
    isPlaceholder: true,
  },

  education: [
    {
      id: 'phd-ijl',
      degree: 'Doctorat en science des matériaux',
      institution: 'Institut Jean Lamour — Université de Lorraine',
      // ÉDITABLE — années exactes à confirmer
      period: 'En cours',
      details:
        'Modélisation multi-physique des transformations de phase dans les aciers Fe-C-Mn (approche champ de phase / grand potentiel CALPHAD).',
      isPlaceholder: true,
    },
    {
      id: 'master-materials',
      degree: 'Master en science des matériaux',
      institution: 'Université de Lorraine',
      period: 'À préciser',
      details:
        'Spécialisation en métallurgie physique, thermodynamique et simulation numérique des microstructures.',
      isPlaceholder: true,
    },
    {
      id: 'licence-sciences',
      degree: 'Licence en sciences physiques / matériaux',
      institution: 'À préciser',
      period: 'À préciser',
      details:
        'Formation fondamentale en physique de la matière condensée et en chimie des solides.',
      isPlaceholder: true,
    },
  ],

  experience: [
    {
      id: 'phd-research',
      role: 'Doctorant — chercheur en formation',
      organization: 'Institut Jean Lamour, Université de Lorraine',
      period: 'En cours',
      description:
        'Recherche sur la croissance de la ferrite et les propriétés d’interface dans les aciers, avec présentation de résultats en congrès (Matériaux, DIFsol).',
      highlights: [
        'Modélisation champ de phase de la croissance de la ferrite dans les aciers Fe-C-Mn',
        'Poster « Phase Field Modeling of Ferrite Growth… » — Congrès Matériaux 2022 (Lille)',
        'Poster sur l’anisotropie des propriétés d’interface (transformation austénite–ferrite) — journée DIFsol',
        'Échange / collaboration — Leibniz-IWT, Brême',
      ],
      isPlaceholder: true,
    },
    {
      id: 'teaching-assist',
      role: 'Encadrement / enseignement (si applicable)',
      organization: 'Université de Lorraine',
      period: 'À préciser',
      description:
        'Placeholder — remplacez par TD, TP, tutorat ou encadrement d’étudiants si pertinent.',
      highlights: [
        'Exemple : travaux dirigés en métallurgie ou simulation numérique',
      ],
      isPlaceholder: true,
    },
  ],

  interests: [
    {
      id: 'research-methods',
      label: 'Modélisation numérique',
      detail:
        'Approches champ de phase, couplage CALPHAD et simulation de microstructures.',
      isPlaceholder: true,
    },
    {
      id: 'scientific-exchange',
      label: 'Échanges scientifiques',
      detail:
        'Congrès, journées thématiques et collaborations internationales (ex. Leibniz-IWT).',
      isPlaceholder: true,
    },
    {
      id: 'photography',
      label: 'Photographie',
      detail:
        'Portraits et archives visuelles du parcours académique (voir la page Photos).',
      isPlaceholder: true,
    },
  ],

  languages: [
    {
      id: 'fr',
      language: 'Français',
      level: 'Courant / langue de travail',
      isPlaceholder: true,
    },
    {
      id: 'en',
      language: 'Anglais',
      level: 'Professionnel (écrit scientifique, présentations)',
      isPlaceholder: true,
    },
    {
      id: 'mg',
      language: 'Malgache',
      level: 'Langue maternelle (à confirmer)',
      isPlaceholder: true,
    },
  ],

  skills: [
    {
      id: 'materials',
      category: 'Science des matériaux',
      items: [
        'Transformations de phase (austénite–ferrite)',
        'Thermodynamique / CALPHAD',
        'Métallurgie des aciers Fe-C-Mn',
      ],
      isPlaceholder: true,
    },
    {
      id: 'numerical',
      category: 'Simulation & calcul',
      items: [
        'Modélisation champ de phase',
        'Approche grand potentiel',
        'Analyse de microstructures',
      ],
      isPlaceholder: true,
    },
    {
      id: 'tools',
      category: 'Outils',
      items: [
        'Python / scripts scientifiques',
        'Suite bureautique & LaTeX',
        'Présentation de posters et articles',
      ],
      isPlaceholder: true,
    },
  ],
}
