/**
 * Editable CV page content.
 *
 * Replace texts marked `isPlaceholder: true` (or “To confirm” fields)
 * with real information — dates, institutions, job titles, contact details, etc.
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
    title: 'PhD candidate in materials science',
    // EDITABLE — provisional contact details
    email: 'hilarry.harris@exemple.fr',
    phone: '+33 6 00 00 00 00',
    location: 'Nancy, France',
    links: [
      {
        label: 'ORCID (to fill in)',
        href: 'https://orcid.org/',
      },
      {
        label: 'LinkedIn (to fill in)',
        href: 'https://www.linkedin.com/',
      },
    ],
    isPlaceholder: true,
  },

  education: [
    {
      id: 'phd-ijl',
      degree: 'PhD in materials science',
      institution: 'Institut Jean Lamour — Université de Lorraine',
      // EDITABLE — exact years to confirm
      period: 'In progress',
      details:
        'Multi-physics modeling of phase transformations in Fe-C-Mn steels (phase-field / CALPHAD grand-potential approach).',
      isPlaceholder: true,
    },
    {
      id: 'master-materials',
      degree: 'Master’s in materials science',
      institution: 'Université de Lorraine',
      period: 'To confirm',
      details:
        'Specialization in physical metallurgy, thermodynamics, and numerical simulation of microstructures.',
      isPlaceholder: true,
    },
    {
      id: 'licence-sciences',
      degree: 'Bachelor’s in physical sciences / materials',
      institution: 'To confirm',
      period: 'To confirm',
      details:
        'Foundational training in condensed-matter physics and solid-state chemistry.',
      isPlaceholder: true,
    },
  ],

  experience: [
    {
      id: 'phd-research',
      role: 'PhD candidate — researcher in training',
      organization: 'Institut Jean Lamour, Université de Lorraine',
      period: 'In progress',
      description:
        'Research on ferrite growth and interface properties in steels, with results presented at conferences (Matériaux, DIFsol).',
      highlights: [
        'Phase-field modeling of ferrite growth in Fe-C-Mn steels',
        'Poster “Phase Field Modeling of Ferrite Growth…” — Matériaux 2022 congress (Lille)',
        'Poster on anisotropy of interface properties (austenite–ferrite transformation) — DIFsol day',
        'Exchange / collaboration — Leibniz-IWT, Bremen',
      ],
      isPlaceholder: true,
    },
    {
      id: 'teaching-assist',
      role: 'Teaching / mentoring (if applicable)',
      organization: 'Université de Lorraine',
      period: 'To confirm',
      description:
        'Placeholder — replace with tutorials, labs, tutoring, or student mentoring if relevant.',
      highlights: [
        'Example: tutorials in metallurgy or numerical simulation',
      ],
      isPlaceholder: true,
    },
  ],

  interests: [
    {
      id: 'research-methods',
      label: 'Numerical modeling',
      detail:
        'Phase-field approaches, CALPHAD coupling, and microstructure simulation.',
      isPlaceholder: true,
    },
    {
      id: 'scientific-exchange',
      label: 'Scientific exchange',
      detail:
        'Conferences, thematic days, and international collaborations (e.g. Leibniz-IWT).',
      isPlaceholder: true,
    },
    {
      id: 'photography',
      label: 'Photography',
      detail:
        'Portraits and visual archives from the academic path (see the Photos page).',
      isPlaceholder: true,
    },
  ],

  languages: [
    {
      id: 'fr',
      language: 'French',
      level: 'Fluent / working language',
      isPlaceholder: true,
    },
    {
      id: 'en',
      language: 'English',
      level: 'Professional (scientific writing, presentations)',
      isPlaceholder: true,
    },
    {
      id: 'mg',
      language: 'Malagasy',
      level: 'Native language (to confirm)',
      isPlaceholder: true,
    },
  ],

  skills: [
    {
      id: 'materials',
      category: 'Materials science',
      items: [
        'Phase transformations (austenite–ferrite)',
        'Thermodynamics / CALPHAD',
        'Metallurgy of Fe-C-Mn steels',
      ],
      isPlaceholder: true,
    },
    {
      id: 'numerical',
      category: 'Simulation & computing',
      items: [
        'Phase-field modeling',
        'Grand-potential approach',
        'Microstructure analysis',
      ],
      isPlaceholder: true,
    },
    {
      id: 'tools',
      category: 'Tools',
      items: [
        'Python / scientific scripting',
        'Office suite & LaTeX',
        'Poster and paper presentation',
      ],
      isPlaceholder: true,
    },
  ],
}
