import { useEffect, useState } from 'react'
import { Menu, Search, ShoppingBag, Ticket, X } from 'lucide-react'
import Wordmark from './Wordmark'

const NAV = ['Erlebnisse', 'Empfänger', 'Anlass']

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid ? 'bg-ink/95 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <button
            className="text-white lg:hidden"
            aria-label="Menü"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <a href="#top" aria-label="geschenkidee.de Startseite">
            <Wordmark light />
          </a>
        </div>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <a
              key={item}
              href="#erlebnisse"
              className="text-[0.82rem] font-medium tracking-wide text-white/80 transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5 text-white/90">
          <button className="hidden items-center gap-2 text-[0.82rem] font-medium transition-colors hover:text-white sm:flex" aria-label="Suchen">
            <Search size={17} />
            <span className="hidden md:inline">Suchen</span>
          </button>
          <button className="hidden items-center gap-2 text-[0.82rem] font-medium transition-colors hover:text-white sm:flex" aria-label="Gutschein einlösen">
            <Ticket size={17} />
            <span className="hidden md:inline">Einlösen</span>
          </button>
          <button className="relative" aria-label="Warenkorb">
            <ShoppingBag size={18} />
            <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[0.55rem] font-semibold text-ink">
              2
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-ink px-5 pb-6 pt-2 lg:hidden">
          {NAV.map((item) => (
            <a
              key={item}
              href="#erlebnisse"
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-sm font-medium text-white/85"
            >
              {item}
            </a>
          ))}
          <div className="mt-4 flex gap-4 text-sm text-white/70">
            <span className="flex items-center gap-2"><Search size={16} /> Suchen</span>
            <span className="flex items-center gap-2"><Ticket size={16} /> Einlösen</span>
          </div>
        </div>
      )}
    </header>
  )
}
