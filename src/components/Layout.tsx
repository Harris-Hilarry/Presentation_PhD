import { NavLink, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/cv', label: 'CV' },
  { to: '/travaux', label: 'Travaux' },
  { to: '/photos', label: 'Photos' },
] as const

export function Layout() {
  const { pathname } = useLocation()
  const showPhotosHeaderScrim = pathname === '/photos'

  return (
    <div className="min-h-svh flex flex-col">
      <header className="absolute inset-x-0 top-0 z-20">
        {showPhotosHeaderScrim ? (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-28"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,26,31,0.72) 0%, rgba(13,26,31,0.28) 55%, transparent 100%)',
            }}
            aria-hidden
          />
        ) : null}
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <NavLink
            to="/"
            className="font-display whitespace-nowrap text-sm tracking-[0.08em] text-paper/90 transition-opacity hover:opacity-100 sm:text-base"
          >
            Hilarry Harris
          </NavLink>
          <nav aria-label="Navigation principale">
            <ul className="flex items-center gap-1 sm:gap-2">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    className={({ isActive }) =>
                      [
                        'px-2.5 py-1.5 text-xs tracking-wide transition-colors sm:px-3 sm:text-sm',
                        isActive
                          ? 'text-paper'
                          : 'text-paper/65 hover:text-paper',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display text-base text-ink">Hilarry Harris</p>
          <p className="text-ink-soft/80">
            © {new Date().getFullYear()} Andrimamitiana Hilarry Harris
          </p>
        </div>
      </footer>
    </div>
  )
}
