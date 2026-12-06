import { Link } from 'react-router-dom'

const destinations = [
  {
    to: '/cv',
    label: 'CV',
    hint: 'Parcours et formations',
  },
  {
    to: '/travaux',
    label: 'Travaux',
    hint: 'Recherche et projets',
  },
  {
    to: '/photos',
    label: 'Photos',
    hint: 'Moments et regards',
  },
] as const

export function Home() {
  return (
    <>
      <section className="relative min-h-svh overflow-hidden bg-ink">
        {/* Mobile: portrait as full-bleed visual plane */}
        <div className="absolute inset-0 lg:hidden">
          <img
            src="/images/portrait.jpeg"
            alt=""
            className="animate-drift h-full w-full object-cover object-[center_12%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,26,31,0.55) 0%, rgba(20,37,43,0.45) 38%, rgba(20,37,43,0.92) 72%, rgba(13,26,31,0.98) 100%)',
            }}
            aria-hidden
          />
        </div>

        {/* Desktop atmosphere behind the split composition */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 15% 80%, rgba(31,111,91,0.28), transparent 55%), linear-gradient(160deg, #0d1a1f 0%, #14252b 45%, #1a3038 100%)',
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 hidden opacity-[0.14] lg:block"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(232,240,236,0.45) 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto grid min-h-svh max-w-6xl lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="flex flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-20 lg:pb-24">
            <p className="animate-fade text-xs uppercase tracking-[0.28em] text-sand sm:text-sm">
              Andrimamitiana Hilarry Harris
            </p>
            <h1 className="animate-rise delay-1 mt-4 font-display text-[clamp(2.75rem,8vw,5.25rem)] font-semibold leading-[0.95] tracking-tight text-paper">
              Hilarry Harris
            </h1>
            <p className="animate-rise delay-2 mt-6 max-w-lg text-base leading-relaxed text-paper/80 sm:text-lg">
              Chercheur en formation doctorale. Ce site rassemble, au fil du
              temps, mon parcours, mes travaux et quelques images du chemin.
            </p>

            <nav
              aria-label="Explorer le site"
              className="animate-rise delay-3 mt-10 flex flex-wrap items-end gap-x-8 gap-y-4"
            >
              {destinations.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group inline-flex flex-col"
                >
                  <span className="font-display text-xl text-paper underline decoration-sand/40 decoration-1 underline-offset-8 transition-colors group-hover:decoration-sand">
                    {item.label}
                  </span>
                  <span className="mt-2 text-xs tracking-wide text-paper/55">
                    {item.hint}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Desktop: dominant portrait plane — edge flush, no card chrome */}
          <div className="relative hidden min-h-svh w-full lg:block">
            <img
              src="/images/portrait.jpeg"
              alt="Portrait de Hilarry Harris"
              className="animate-drift absolute inset-0 h-full w-full object-cover object-[center_12%]"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-ink via-ink/45 to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Une présence en construction
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
            <p>
              Bienvenue. Je suis Andrimamitiana Hilarry Harris — Hilarry pour
              faire simple. J&apos;explore des questions de recherche avec
              curiosité et rigueur, et je documente ici ce qui mûrit : idées,
              écrits, et fragments visuels.
            </p>
            <p>
              Les pages CV, Travaux et Photos s&apos;enrichiront progressivement.
              En attendant, naviguez librement : chaque section est déjà
              accessible et prête à accueillir le contenu à venir.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
