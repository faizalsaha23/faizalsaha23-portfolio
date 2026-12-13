import { PROFILE, HERO_CHIPS } from '../data/portfolio'
import ProjectRunway from './ProjectRunway'

// `entered` flips when the intro is clicked. It is used as a key so the name's rise animation replays.
export default function Hero({ entered }) {
  const [first, last] = PROFILE.name.split(' ')

  const intro = (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {HERO_CHIPS.map((chip) => (
          <a key={chip} href="#projects" className="rounded-full border-2 border-ink bg-card px-3 py-1 text-sm font-bold">{chip}</a>
        ))}
      </div>
      <p className="mb-4 text-lg font-medium text-muted">{PROFILE.role}</p>
      <h1 key={String(entered)} className="font-display text-6xl font-extrabold leading-[0.95] md:text-7xl lg:text-8xl">
        <span className="rise-line"><span>{first}</span></span>
        <span className="rise-line"><span style={{ animationDelay: '150ms' }}>{last}</span></span>
      </h1>
      <p className="mt-5 max-w-md text-lg">{PROFILE.tagline}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#projects" className="rounded-full border-2 border-ink bg-ink px-6 py-3 font-bold text-bg hover:bg-coral hover:text-ink">See my projects</a>
        <a href="#contact" className="rounded-full border-2 border-ink px-6 py-3 font-bold hover:bg-card">Contact me</a>
      </div>
    </>
  )

  return (
    <section id="home" className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--bg) 0%, color-mix(in srgb, var(--sun) 35%, var(--bg)) 100%)' }}>
      <div className="orb absolute -right-16 top-6 h-64 w-64 rounded-full md:right-1/3 md:h-96 md:w-96" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 pb-40 pt-14 md:pb-48 md:pt-20">
        <ProjectRunway intro={intro} />
      </div>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 h-24 w-full md:h-32" aria-hidden="true">
        <path d="M0 60 C240 120 480 0 720 60 S1200 120 1440 50 V120 H0 Z" fill="var(--sea)" />
      </svg>
    </section>
  )
}
