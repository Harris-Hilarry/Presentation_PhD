import { Link } from 'react-router-dom'
import { cv } from '../data/cv'

function PlaceholderMark({ show }: { show?: boolean }) {
  if (!show) return null
  return (
    <span className="ml-2 text-[0.7rem] font-sans tracking-normal text-ink-soft/55 normal-case">
      · éditable
    </span>
  )
}

export function Cv() {
  const { contact, education, experience, interests, languages, skills } = cv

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
            Curriculum vitæ
          </p>
          <h1 className="animate-rise delay-1 mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-paper sm:text-5xl">
            CV
          </h1>
          <p className="animate-rise delay-2 mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
            Parcours académique, expériences et compétences de{' '}
            {contact.fullName} — chercheur en formation doctorale.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-14 sm:px-8 sm:py-20 sm:space-y-20">
          {/* Contact */}
          <div className="animate-rise delay-1">
            <p className="text-xs uppercase tracking-[0.2em] text-teal">
              Contact
              <PlaceholderMark show={contact.isPlaceholder} />
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {contact.fullName}
            </h2>
            <p className="mt-2 text-base text-ink-soft sm:text-lg">
              {contact.title}
            </p>
            <dl className="mt-8 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-ink-soft/70">
                  E-mail
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="border-b border-teal/30 text-ink transition-colors hover:border-teal hover:text-teal-deep"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-ink-soft/70">
                  Téléphone
                </dt>
                <dd className="mt-2 text-ink">{contact.phone}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-ink-soft/70">
                  Localisation
                </dt>
                <dd className="mt-2 text-ink">{contact.location}</dd>
              </div>
            </dl>
            {contact.links.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {contact.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-ink-soft underline decoration-sand/50 underline-offset-4 transition-colors hover:text-teal-deep hover:decoration-teal"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Éducation */}
          <div className="animate-rise delay-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Éducation
            </h2>
            <ul className="mt-8 space-y-10 border-t border-ink/10 pt-8">
              {education.map((item) => (
                <li key={item.id} className="grid gap-3 lg:grid-cols-[10rem_1fr] lg:gap-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-teal sm:pt-1">
                    {item.period}
                    <PlaceholderMark show={item.isPlaceholder} />
                  </p>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft sm:text-base">
                      {item.institution}
                    </p>
                    <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
                      {item.details}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Expérience professionnelle */}
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Expérience professionnelle
            </h2>
            <ul className="mt-8 space-y-12 border-t border-ink/10 pt-8">
              {experience.map((item) => (
                <li key={item.id} className="grid gap-3 lg:grid-cols-[10rem_1fr] lg:gap-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-teal sm:pt-1">
                    {item.period}
                    <PlaceholderMark show={item.isPlaceholder} />
                  </p>
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft sm:text-base">
                      {item.organization}
                    </p>
                    <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-soft sm:text-base">
                      {item.description}
                    </p>
                    {item.highlights.length > 0 ? (
                      <ul className="mt-4 max-w-prose space-y-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                        {item.highlights.map((line) => (
                          <li key={line} className="flex gap-3">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal"
                              aria-hidden
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Centres d’intérêt */}
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Centres d&apos;intérêt
            </h2>
            <ul className="mt-8 grid gap-8 border-t border-ink/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {interests.map((item) => (
                <li key={item.id}>
                  <p className="text-xs uppercase tracking-[0.18em] text-teal">
                    {item.label}
                    <PlaceholderMark show={item.isPlaceholder} />
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Langues */}
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Langues
            </h2>
            <ul className="mt-8 divide-y divide-ink/10 border-t border-ink/10">
              {languages.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <span className="font-display text-lg font-semibold text-ink">
                    {item.language}
                    <PlaceholderMark show={item.isPlaceholder} />
                  </span>
                  <span className="text-sm text-ink-soft sm:text-right sm:text-base">
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Skills
            </h2>
            <ul className="mt-8 grid gap-10 border-t border-ink/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <li key={group.id}>
                  <p className="text-xs uppercase tracking-[0.18em] text-teal">
                    {group.category}
                    <PlaceholderMark show={group.isPlaceholder} />
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-ink-soft/70">
            Les rubriques se complètent au fil du temps — dates, coordonnées et
            intitulés exacts peuvent être mis à jour dans{' '}
            <code className="rounded bg-mist px-1.5 py-0.5 text-xs text-ink">
              src/data/cv.ts
            </code>
            .
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 border-b border-teal/40 pb-1 text-sm text-ink transition-colors hover:border-teal hover:text-teal-deep"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </>
  )
}
