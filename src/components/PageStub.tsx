import { Link } from 'react-router-dom'

type PageStubProps = {
  title: string
  description: string
}

export function PageStub({ title, description }: PageStubProps) {
  return (
    <section className="relative min-h-svh overflow-hidden bg-ink pt-24 text-paper">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 20% 0%, #1f6f5b55, transparent), radial-gradient(ellipse 60% 40% at 90% 20%, #c9b89633, transparent)',
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="animate-rise text-xs uppercase tracking-[0.22em] text-sand">
          Bientôt disponible
        </p>
        <h1 className="animate-rise delay-1 mt-4 font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
          {title}
        </h1>
        <p className="animate-rise delay-2 mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
          {description}
        </p>
        <Link
          to="/"
          className="animate-rise delay-3 mt-10 inline-flex items-center gap-2 border-b border-sand/60 pb-1 text-sm text-paper transition-colors hover:border-sand hover:text-sand"
        >
          ← Retour à l&apos;accueil
        </Link>
      </div>
    </section>
  )
}
