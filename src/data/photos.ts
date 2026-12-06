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
    src: '/images/difsol.jpeg',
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
    id: 'portrait-pro',
    src: '/images/portrait.jpeg',
    alt: 'Portrait professionnel de Hilarry Harris',
    // ÉDITABLE — date exacte inconnue (pas d’EXIF)
    date: 'À préciser',
    occasion: 'Portrait professionnel',
    description:
      'Portrait en costume utilisé pour le site et les présentations académiques.',
    captionIsPlaceholder: true,
  },
]
