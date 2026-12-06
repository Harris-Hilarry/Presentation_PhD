import { Link } from 'react-router-dom'
import { publicUrl } from '../lib/publicUrl'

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
        {/* Dominant atmosphere — full-bleed library plane */}
        <div className="absolute inset-0">
          <img
            src={publicUrl('images/hero.jpg')}
            alt=""
            className="animate-drift h-full w-full scale-105 object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(13,26,31,0.9) 0%, rgba(20,37,43,0.78) 32%, rgba(20,37,43,0.42) 55%, rgba(20,37,43,0.18) 72%, rgba(13,26,31,0.2) 100%)',
            }}
            aria-hidden
          />
          {/* Mobile vertical deepen for copy over portrait midtones */}
          <div
            className="absolute inset-0 lg:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,26,31,0.35) 0%, rgba(20,37,43,0.28) 28%, rgba(13,26,31,0.72) 52%, rgba(13,26,31,0.9) 72%, rgba(13,26,31,0.97) 100%)',
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(232,240,236,0.5) 1px, transparent 0)',
              backgroundSize: '22px 22px',
            }}
            aria-hidden
          />
        </div>

        {/* Portrait plane — viewport-edge flush, soft left veil into atmosphere */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-[min(58vw,34rem)] sm:w-[min(48vw,36rem)] lg:w-[min(48vw,42rem)]"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 14%, rgba(0,0,0,0.85) 34%, #000 52%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.35) 14%, rgba(0,0,0,0.85) 34%, #000 52%)',
          }}
        >
          <img
            src={publicUrl('images/portrait.jpeg')}
            alt="Portrait de Hilarry Harris"
            className="animate-veil h-full w-full object-cover object-[center_12%]"
          />
        </div>

        {/* Top scrim so nav stays readable over light portrait wall */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,26,31,0.72) 0%, rgba(13,26,31,0.28) 55%, transparent 100%)',
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col justify-end px-5 pb-12 pt-28 sm:px-8 sm:pb-20 lg:pb-24">
          <div className="max-w-xl lg:max-w-2xl">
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
