import { useEffect, useState } from 'react'
import { contactInfo } from '../data/content'

const links = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Process', '#process'],
  ['Gallery', '#gallery'],
  ['Cost Calculator', '#calculator'],
  ['FAQ', '#faq'],
  ['Contact', '#contact'],
]

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-navy/95 backdrop-blur ${scrolled ? 'shadow-lg' : ''}`}>
      <nav className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2 text-white font-bold text-lg md:text-xl">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Ashfaque <span className="text-brand-orange">Construction</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-sm text-slate-100">
          {links.map(([label, href]) => (
            <li key={href}><a href={href} className="navlink">{label}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button aria-label="Toggle dark mode" onClick={() => setDark(!dark)} className="text-white p-2 rounded-full hover:bg-white/10 transition">
            {dark ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.36 6.36l-.7-.7M6.34 6.34l-.7-.7m12.02 0l-.7.7M6.34 17.66l-.7.7M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            )}
          </button>
          <a href={`tel:${contactInfo.phoneRaw}`} className="hidden sm:inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orangeDark text-white text-sm font-semibold px-4 py-2 rounded-full transition">
            Call Now
          </a>
          <button className="lg:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="lg:hidden bg-navy-800 px-5 pb-5">
          <ul className="flex flex-col gap-3 text-slate-100 text-sm pt-2">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
