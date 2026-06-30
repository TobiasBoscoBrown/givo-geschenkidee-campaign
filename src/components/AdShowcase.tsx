import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

const AD_IMG =
  'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=1200&q=80'

function AdLogo({ className }: { className?: string }) {
  return (
    <span className={`font-serif leading-none tracking-tight text-white ${className ?? ''}`}>
      geschenkidee<span className="text-white/55">.de</span>
    </span>
  )
}

/* Meta Feed — 1:1 square */
function FeedAd() {
  return (
    <div className="relative aspect-square w-full overflow-hidden bg-ink shadow-2xl">
      <img src={AD_IMG} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" />
      <div className="relative flex h-full flex-col justify-between p-6">
        <AdLogo className="text-base" />
        <div>
          <p className="eyebrow text-[0.55rem] text-white/70">Erlebnisse, die bleiben</p>
          <h3 className="mt-2 font-serif text-3xl font-medium leading-[1.04] text-white">
            Verschenke Momente, die bleiben
          </h3>
          <button className="mt-4 inline-flex items-center gap-2 bg-white px-4 py-2 text-[0.7rem] font-semibold text-ink">
            Erlebnis finden <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}

/* Instagram Story — 9:16 vertical */
function StoryAd() {
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-[1.4rem] bg-ink shadow-2xl ring-1 ring-black/10">
      <img src={AD_IMG} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent to-ink/95" />
      {/* story progress bar */}
      <div className="absolute inset-x-3 top-3 flex gap-1">
        <span className="h-[2px] flex-1 rounded-full bg-white" />
        <span className="h-[2px] flex-1 rounded-full bg-white/35" />
        <span className="h-[2px] flex-1 rounded-full bg-white/35" />
      </div>
      <div className="absolute left-4 top-7 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white font-serif text-xs text-ink">
          g
        </span>
        <span className="text-[0.7rem] font-medium text-white">geschenkidee.de</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-7 text-center">
        <p className="eyebrow text-[0.5rem] text-white/70">Erlebnisse, die bleiben</p>
        <h3 className="mt-2 font-serif text-[1.7rem] font-medium leading-[1.05] text-white">
          Verschenke Momente, die bleiben
        </h3>
        <div className="mt-4 w-full rounded-full bg-white py-2 text-[0.72rem] font-semibold text-ink">
          Erlebnis finden
        </div>
        <p className="mt-2 text-[0.6rem] text-white/60">Nach oben wischen</p>
      </div>
    </div>
  )
}

/* Horizontal display banner */
function BannerAd() {
  return (
    <div className="relative aspect-[16/5] w-full overflow-hidden bg-ink shadow-2xl">
      <img src={AD_IMG} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_35%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/60 to-ink/20" />
      <div className="relative flex h-full items-center justify-between gap-4 px-6 sm:px-10">
        <div>
          <AdLogo className="text-sm" />
          <h3 className="mt-1.5 font-serif text-xl font-medium leading-tight text-white sm:text-2xl">
            Verschenke Momente, die bleiben
          </h3>
          <p className="mt-0.5 hidden text-[0.72rem] text-white/70 sm:block">
            Über 7.000 Erlebnisse · 3 Jahre gültig
          </p>
        </div>
        <button className="shrink-0 inline-flex items-center gap-2 bg-white px-4 py-2.5 text-[0.72rem] font-semibold text-ink sm:px-5">
          Erlebnis finden <ArrowRight size={13} />
        </button>
      </div>
    </div>
  )
}

function Mock({
  label,
  spec,
  children,
}: {
  label: string
  spec: string
  children: React.ReactNode
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[0.8rem] font-semibold text-ink">{label}</span>
        <span className="text-[0.68rem] font-medium tracking-wide text-stone1">{spec}</span>
      </div>
      {children}
    </div>
  )
}

export default function AdShowcase() {
  return (
    <section id="kampagne" className="bg-warmink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-gold">Eine Idee · jedes Format</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl font-medium leading-[1.05] text-white sm:text-5xl">
            Dieselbe Kampagne, jedes Format
          </h2>
          <p className="mt-5 max-w-xl text-[0.95rem] font-light leading-relaxed text-white/65">
            Eine konsistente Bildsprache, ein Versprechen — vom Social-Feed bis zum
            Display-Banner. Hier dieselbe Kampagne, adaptiert für die Kanäle, auf denen
            geschenkidee.de Kund:innen erreicht.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <Mock label="Meta Feed" spec="1:1 · 1080 × 1080">
              <FeedAd />
            </Mock>
          </Reveal>
          <Reveal className="lg:col-span-3" delay={0.12}>
            <Mock label="Instagram Story" spec="9:16 · 1080 × 1920">
              <StoryAd />
            </Mock>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.19}>
            <div className="flex flex-col gap-8">
              <Mock label="Display-Banner" spec="16:5 · Leaderboard">
                <BannerAd />
              </Mock>
              <div className="border-t border-white/10 pt-6">
                <p className="text-[0.8rem] leading-relaxed text-white/55">
                  Jedes Asset teilt sich Headline, Serif-Typografie, Logo und CTA — nur das
                  Seitenverhältnis und die Bildausschnitte passen sich dem Kanal an. So bleibt
                  die Marke über alle Touchpoints hinweg wiedererkennbar.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
