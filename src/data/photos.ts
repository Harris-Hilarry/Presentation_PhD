import { publicUrl } from '../lib/publicUrl'

/**
 * Photo gallery captions.
 *
 * Edit this file to set real dates, occasions, and descriptions.
 * Entries marked `captionIsPlaceholder: true` are provisional
 * (no EXIF / limited filename info) — replace freely.
 *
 * Assets intentionally excluded:
 * - public/favicon.svg — site chrome
 * - public/images/hero.jpg — library atmosphere for the hero (not a personal photo)
 *
 * Image file renamed for ASCII URLs:
 * - public/images/materiaux.jpg (formerly « matériaux.jpg »)
 */
export type Photo = {
  id: string
  src: string
  alt: string
  /** Date shown under the photo */
  date: string
  /** Short occasion / context */
  occasion: string
  /** Short description under the occasion */
  description: string
  /** true = provisional caption to complete */
  captionIsPlaceholder?: boolean
}

export const photos: Photo[] = [
  {
    id: 'difsol-poster',
    src: publicUrl('images/difsol.jpeg'),
    alt: 'Hilarry Harris in front of his scientific poster at a DIFsol day',
    // EDITABLE — exact date unknown (no EXIF)
    date: 'To confirm',
    // Occasion inferred from filename « difsol » + badge visible on the photo
    occasion: 'DIFsol day — poster presentation',
    description:
      'In front of the poster “Effect of Anisotropy of Interface Properties on the Austenite-Ferrite Transformation” (Institut Jean Lamour, Université de Lorraine).',
    captionIsPlaceholder: true,
  },
  {
    id: 'materiaux-2022',
    src: publicUrl('images/materiaux.jpg'),
    alt: 'Hilarry Harris in front of his poster at the Matériaux 2022 congress in Lille',
    // EDITABLE — badge « MATÉRIAUX 2022 · LILLE »; day/month to confirm
    date: '2022',
    occasion: 'Matériaux 2022 congress — Lille',
    description:
      'Poster presentation “Phase Field Modeling of Ferrite Growth in Fe-C-Mn Steels: A CALPHAD-Based Grand-Potential Approach” (Institut Jean Lamour, Université de Lorraine).',
    captionIsPlaceholder: true,
  },
  {
    id: 'bremen-iwt',
    src: publicUrl('images/bremen.jpeg'),
    alt: 'Group photo in front of Leibniz-IWT in Bremen',
    // EDITABLE — exact date unknown (no usable EXIF)
    date: 'To confirm',
    occasion: 'Visit / collaboration — Leibniz-IWT, Bremen',
    description:
      'Group photo in front of the entrance of the Leibniz-Institut für Werkstofforientierte Technologien (IWT) in Bremen.',
    captionIsPlaceholder: true,
  },
  {
    id: 'portrait-pro',
    src: publicUrl('images/portrait.jpeg'),
    alt: 'Professional portrait of Hilarry Harris',
    // EDITABLE — exact date unknown (no EXIF)
    date: 'To confirm',
    occasion: 'Professional portrait',
    description:
      'Suit portrait used for the site and academic presentations.',
    captionIsPlaceholder: true,
  },
]
