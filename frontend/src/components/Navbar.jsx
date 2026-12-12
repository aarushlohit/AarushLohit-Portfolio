import { useState } from 'react'
import { navLinks, site } from '../data/content.js'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons.jsx'
import { ThemeToggle } from './ThemeToggle.jsx'

export function Navbar({ activeSectionId = '' }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Top Floating Glass Pill Navbar (HackCanada style) */}
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 sm:pr-28 pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 rounded-full bg-white/25 dark:bg-black/30 backdrop-blur-md border border-white/40 dark:border-white/20 px-4 sm:px-5 py-2 shadow-lg shadow-black/10 text-white w-full md:w-fit max-w-[calc(100%-1rem)] md:max-w-none">
          {/* Brand icon / Mascot */}
          <a
            href="#top"
            className="flex items-center gap-2 group font-display font-bold text-base sm:text-lg text-white drop-shadow-sm hover:scale-105 transition-transform whitespace-nowrap shrink-0"
            aria-label="A. Lohit home"
          >
            <span className="text-xl">🦫</span>
            <span className="tracking-wide">{site.name}</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 font-display font-medium text-sm text-white/95 whitespace-nowrap">
            {navLinks.map((l) => {
              const active = activeSectionId === l.href.replace('#', '')
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className={`px-2.5 lg:px-3 py-1 rounded-full transition-all duration-150 ${
                    active
                      ? 'bg-white/30 text-white font-bold shadow-sm'
                      : 'hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {l.label}
                </a>
              )
            })}
          </nav>

          {/* Socials & Theme */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-white shrink-0">
            <a
              href={site.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-white/25 transition-colors"
              aria-label="GitHub profile"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:bg-white/25 transition-colors hidden sm:inline-block"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={site.email}
              className="p-1.5 rounded-full hover:bg-white/25 transition-colors hidden sm:inline-block"
              aria-label="Email"
            >
              <MailIcon className="h-4 w-4" />
            </a>
            <ThemeToggle />

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-1.5 rounded-full hover:bg-white/25"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              <span className="font-display font-bold text-xs">{open ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Official Corner Badge (matches HackCanada MLH badge in top right!) */}
      <div className="fixed top-0 right-4 sm:right-8 z-40 hidden sm:block">
        <div className="bg-[#fffcf6] text-[#2c1d11] border-b-4 border-x-2 border-[#b59975] shadow-xl px-3 py-2.5 rounded-b-xl text-center font-display leading-tight scale-90 sm:scale-100 hover:translate-y-1 transition-transform">
          <div className="text-[10px] font-black uppercase tracking-wider text-red-600">
            CERT-IN
          </div>
          <div className="text-xs font-black tracking-tight uppercase">
            RESEARCHER
          </div>
          <div className="text-[9px] font-bold text-stone-500 mt-0.5 border-t border-stone-200 pt-0.5">
            2026 SEASON
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed top-20 inset-x-4 z-50 md:hidden bg-[#fffdfa]/95 dark:bg-[#151f2b]/95 backdrop-blur-lg border-2 border-[#d9c7a7] rounded-3xl p-5 shadow-2xl">
          <nav className="flex flex-col gap-2 font-display text-center text-stone-800 dark:text-stone-100">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-2.5 rounded-xl hover:bg-amber-100 dark:hover:bg-stone-800 font-bold"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
