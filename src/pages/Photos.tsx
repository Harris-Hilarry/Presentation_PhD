import { Link } from 'react-router-dom'
import { photos } from '../data/photos'

export function Photos() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-24 text-paper">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 80% 50% at 20% 0%, #1f6f5b55, transparent), radial-gradient(ellipse 60% 40% at 90% 20%, #c9b89633, transparent)',
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="animate-fade text-xs uppercase tracking-[0.22em] text-sand">
            Galerie
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
            Photos
          </h1>
          <p className="animate-rise delay-2 mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
            Quelques images du parcours — rencontres scientifiques, portraits et
            moments qui jalonnent le chemin.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <ul className="grid gap-14 sm:gap-16 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
            {photos.map((photo, index) => (
              <li
                key={photo.id}
                className={[
                  'animate-rise',
                  index === 0 ? 'delay-1' : 'delay-2',
                  index % 2 === 1 ? 'lg:mt-16' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <figure>
                  <div className="overflow-hidden bg-fog">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <figcaption className="mt-5 space-y-2 border-t border-ink/10 pt-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-teal">
                      {photo.date}
                      {photo.captionIsPlaceholder ? (
                        <span className="ml-2 tracking-normal text-ink-soft/55 normal-case">
                          · légende éditable
                        </span>
                      ) : null}
                    </p>
                    <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      {photo.occasion}
                    </h2>
                    <p className="max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
                      {photo.description}
                    </p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <p className="mt-16 text-sm text-ink-soft/70 sm:mt-20">
            Les légendes se complètent au fil du temps — dates et occasions
            exactes peuvent être mises à jour dans{' '}
            <code className="rounded bg-mist px-1.5 py-0.5 text-xs text-ink">
              src/data/photos.ts
            </code>
            .
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 border-b border-teal/40 pb-1 text-sm text-ink transition-colors hover:border-teal hover:text-teal-deep"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </>
  )
}
