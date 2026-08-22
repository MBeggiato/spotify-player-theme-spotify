import { NavLink, Outlet } from 'react-router-dom'
import { DirtyNavigationGuard } from '@/components/editor/DirtyNavigationGuard'
import { cn } from '@/lib/utils'

export function Layout() {
  return (
    <div className="min-h-screen bg-[var(--color-surface-base)] text-[var(--color-text-heading)]">
      <DirtyNavigationGuard />
      <nav className="nav-terminal" aria-label="Main">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3">
          <NavLink to="/" end className="nav-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]">
            <span className="nav-brand-prefix" aria-hidden>
              ~/
            </span>
            spotify-player-themes
          </NavLink>
          <div className="flex gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn('nav-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]', isActive && 'nav-link-active')
              }
            >
              Gallery
            </NavLink>
            <NavLink
              to="/editor"
              className={({ isActive }) =>
                cn('nav-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]', isActive && 'nav-link-active')
              }
            >
              Editor
            </NavLink>
            <a
              href="https://github.com/MBeggiato/spotify-player-themes"
              className="nav-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>
      <main id="app-main">
        <Outlet />
      </main>
    </div>
  )
}
