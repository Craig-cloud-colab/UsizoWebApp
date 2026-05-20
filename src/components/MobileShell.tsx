import { NavLink } from 'react-router-dom'
import type { PropsWithChildren } from 'react'

function TabLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-xl px-3 py-2 text-sm font-medium transition ${
          isActive ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-700'
        }`
      }
    >
      {label}
    </NavLink>
  )
}

export default function MobileShell({ children }: PropsWithChildren) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-slate-900 text-slate-100 shadow-2xl shadow-slate-950/40">
      <header className="sticky top-0 z-10 border-b border-slate-700 bg-slate-900/95 px-4 pb-3 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur">
        <h1 className="text-lg font-semibold tracking-wide">Usizo Web App</h1>
        <p className="text-xs text-slate-400">Installable, mobile-style experience</p>
      </header>

      <main className="flex-1 px-4 py-5">{children}</main>

      <nav className="sticky bottom-0 z-10 border-t border-slate-700 bg-slate-900/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur">
        <div className="grid grid-cols-3 gap-2">
          <TabLink to="/" label="Home" />
          <TabLink to="/activity" label="Activity" />
          <TabLink to="/profile" label="Profile" />
        </div>
      </nav>
    </div>
  )
}
