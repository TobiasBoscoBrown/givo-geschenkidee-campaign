import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_SLIDES } from '../data'

export default function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % HERO_SLIDES.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      <AnimatePresence mode="sync">
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: 7, ease: 'linear' } }}
        >
          <img
            src={HERO_SLIDES[active].img}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
        </motion.div>
      </AnimatePresence>

      {/* gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/55 to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-12">
        <motion.p
          className="eyebrow text-white/70"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Die Kampagne · Erlebnisse, die bleiben
        </motion.p>

        <motion.h1
          className="mt-5 max-w-3xl font-serif text-[2.9rem] font-medium leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          Verschenke Momente,
          <br />
          die bleiben
        </motion.h1>

        <motion.p
          className="mt-6 max-w-xl text-base font-light leading-relaxed text-white/80 sm:text-lg"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Im Leben zählen nicht die Dinge, sondern die Momente — Erlebnisse und
          Erinnerungen, die ein Leben lang bleiben.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#erlebnisse"
            className="group inline-flex items-center justify-center gap-2 bg-white px-7 py-3.5 text-[0.85rem] font-semibold tracking-wide text-ink transition-all hover:bg-white/90"
          >
            Erlebnis finden
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#erlebnisse"
            className="inline-flex items-center justify-center border border-white/40 px-7 py-3.5 text-[0.85rem] font-medium tracking-wide text-white transition-colors hover:border-white hover:bg-white/5"
          >
            Gutschein einlösen
          </a>
        </motion.div>
      </div>

      {/* carousel dots */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            aria-label={`Bild ${i + 1}`}
            onClick={() => setActive(i)}
            className={`h-[3px] rounded-full transition-all duration-500 ${
              i === active ? 'w-8 bg-white' : 'w-4 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
