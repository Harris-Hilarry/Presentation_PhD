import { publicUrl } from '../lib/publicUrl'

/**
 * Légendes de la galerie Photos.
 *
 * Éditez ce fichier pour renseigner dates, occasions et descriptions réelles.
 * Les entrées marquées `captionIsPlaceholder: true` sont des textes provisoires
 * (pas d’EXIF / info limitée dans le nom de fichier) — à remplacer librement.
 *
 * Assets exclus volontairement :
 * - public/favicon.svg — chrome du site
 * - public/images/hero.jpg — atmosphère bibliothèque du hero (pas une photo personnelle)
 *
 * Fichier image renommé pour URL ASCII :
 * - public/images/materiaux.jpg (anciennement « matériaux.jpg »)
 */
export type Photo = {
  id: string
  src: string
  alt: string
  /** Date affichée sous la photo */
  date: string
  /** Occasion / contexte court */
  occasion: string
  /** Courte description sous l’occasion */
  description: string
  /** true = légende provisoire à compléter */
  captionIsPlaceholder?: boolean
}

export const photos: Photo[] = [
  {
    id: 'difsol-poster',
    src: publicUrl('images/difsol.jpeg'),
    alt: 'Hilarry Harris devant son poster scientifique lors d’une journée DIFsol',
    // ÉDITABLE — date exacte inconnue (pas d’EXIF)
    date: 'À préciser',
    // Occasion déduite du nom de fichier « difsol » + badge visible sur la photo
    occasion: 'Journée DIFsol — présentation de poster',
    description:
      'Devant le poster « Effect of Anisotropy of Interface Properties on the Austenite-Ferrite Transformation » (Institut Jean Lamour, Université de Lorraine).',
    captionIsPlaceholder: true,
  },
  {
    id: 'materiaux-2022',
    src: publicUrl('images/materiaux.jpg'),
    alt: 'Hilarry Harris devant son poster au congrès Matériaux 2022 à Lille',
    // ÉDITABLE — badge « MATÉRIAUX 2022 · LILLE » ; date jour/mois à préciser
    date: '2022',
    occasion: 'Congrès Matériaux 2022 — Lille',
    description:
      'Présentation du poster « Phase Field Modeling of Ferrite Growth in Fe-C-Mn Steels: A CALPHAD-Based Grand-Potential Approach » (Institut Jean Lamour, Université de Lorraine).',
    captionIsPlaceholder: true,
  },
  {
    id: 'bremen-iwt',
    src: publicUrl('images/bremen.jpeg'),
    alt: 'Photo de groupe devant le Leibniz-IWT à Brême',
    // ÉDITABLE — date exacte inconnue (pas d’EXIF exploitable)
    date: 'À préciser',
    occasion: 'Visite / collaboration — Leibniz-IWT, Brême',
    description:
      'Photo de groupe devant l’entrée du Leibniz-Institut für Werkstofforientierte Technologien (IWT) à Brême.',
    captionIsPlaceholder: true,
  },
  {
    id: 'portrait-pro',
    src: publicUrl('images/portrait.jpeg'),
    alt: 'Portrait professionnel de Hilarry Harris',
    // ÉDITABLE — date exacte inconnue (pas d’EXIF)
    date: 'À préciser',
    occasion: 'Portrait professionnel',
    description:
      'Portrait en costume utilisé pour le site et les présentations académiques.',
    captionIsPlaceholder: true,
  },
]
