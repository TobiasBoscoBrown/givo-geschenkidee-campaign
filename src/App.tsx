import { ArrowRight } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import AdShowcase from './components/AdShowcase'
import Reveal from './components/Reveal'
import Wordmark from './components/Wordmark'
import { CATEGORIES, EXPERIENCES, TRUST } from './data'

function PromoBar() {
  return (
    <div className="bg-ink text-center text-[0.72rem] font-medium tracking-wide text-white/85">
      <div className="mx-auto max-w-7xl px-4 py-2">
        Kostenlose Geschenkverpackung und Lieferung zu jeder Bestellung.
      </div>
    </div>
  )
}

function TrustStrip() {
  return (
    <section className="border-b border-hairline bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 divide-x divide-hairline md:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t} className="px-4 py-6 text-center">
              <span className="text-[0.8rem] font-medium tracking-wide text-stone2 sm:text-[0.88rem]">
                {t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experiences() {
  return (
    <section id="erlebnisse" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-stone1">Ausgewählte Erlebnisse</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
                Für jeden Anlass das richtige Erlebnis
              </h2>
            </div>
            <a
              href="#kampagne"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-[0.85rem] font-semibold text-ink"
            >
              Alle Erlebnisse
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.title} delay={(i % 3) * 0.08}>
              <a href="#kampagne" className="group block">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-hairline">
                  <img
                    src={exp.img}
                    alt={exp.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow text-[0.62rem] text-stone1">{exp.category}</p>
                    <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                      {exp.title}
                    </h3>
                    <p className="mt-1.5 text-[0.85rem] font-light leading-relaxed text-stone2">
                      {exp.line}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-[0.82rem] font-semibold text-ink">
                    {exp.price}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MomentBand() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mx-auto mb-8 h-px w-16 bg-gold/60" />
          <blockquote className="font-serif text-3xl font-medium italic leading-[1.12] text-white sm:text-4xl lg:text-[3.25rem]">
            „Im Leben zählen nicht die Dinge,
            <br className="hidden sm:block" /> sondern die Momente.“
          </blockquote>
          <a
            href="#erlebnisse"
            className="group mt-10 inline-flex items-center justify-center gap-2 border border-white/35 px-8 py-3.5 text-[0.85rem] font-medium tracking-wide text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Erlebnis verschenken
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function Newsletter() {
  return (
    <section className="border-b border-white/10 bg-warmink py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-gold">Newsletter</p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl">
            Erhalte Inspiration für unvergessliche Geschenke
          </h2>
          <p className="mt-4 text-[0.92rem] font-light text-white/60">
            Ausgewählte Erlebnisse, saisonale Ideen und exklusive Anlässe — direkt in dein Postfach.
          </p>
          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Deine E-Mail-Adresse"
              className="w-full border border-white/20 bg-transparent px-4 py-3 text-[0.85rem] text-white placeholder:text-white/40 focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap bg-white px-6 py-3 text-[0.82rem] font-semibold text-ink transition-colors hover:bg-white/90"
            >
              Abonnieren
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink pt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark light className="text-2xl" />
            <p className="mt-5 max-w-sm text-[0.88rem] font-light leading-relaxed text-white/55">
              Schenke etwas Unvergessliches — Erlebnisse und Erinnerungen, die ein Leben lang bleiben.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-7">
            <p className="eyebrow text-[0.6rem] text-white/45">Kategorien</p>
            <ul className="mt-4 space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <a href="#erlebnisse" className="text-[0.88rem] text-white/70 transition-colors hover:text-white">
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-[0.6rem] text-white/45">Service</p>
            <ul className="mt-4 space-y-2.5 text-[0.88rem] text-white/70">
              <li><a href="#" className="transition-colors hover:text-white">Gutschein einlösen</a></li>
              <li><a href="#" className="transition-colors hover:text-white">Hilfe & Kontakt</a></li>
              <li><a href="#" className="transition-colors hover:text-white">Umtausch</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-3 py-7 text-[0.72rem] text-white/40 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} geschenkidee.de · GIVO Group</span>
          <span className="text-gold/70">Konzept-Demo für GIVO Group — von Tobias Brown</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <PromoBar />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Experiences />
        <MomentBand />
        <AdShowcase />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
