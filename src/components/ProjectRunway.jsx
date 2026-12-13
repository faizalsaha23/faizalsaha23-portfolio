import { useEffect, useMemo, useRef, useState } from 'react'
import { PROJECTS } from '../data/portfolio'
import RunwayItem from './RunwayItem'
import ProjectCounter from './ProjectCounter'
import ProjectRail from './ProjectRail'
import ProjectModal from './ProjectModal'

const AUTO_MS = 4000

// Hero layout: intro text | rotating poster carousel | side cards for the featured project.
// The carousel auto-advances, and pauses on hover/focus, when the tab is hidden, or while a modal is open.
export default function ProjectRunway({ intro }) {
  const total = PROJECTS.length
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [tabHidden, setTabHidden] = useState(document.hidden)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const timer = useRef(null)

  const reduceMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])
  const next = () => setCurrent((c) => (c + 1) % total)
  const prev = () => setCurrent((c) => (c - 1 + total) % total)

  // Signed distance of every project from the current one, wrapped so the shortest way round wins
  const offsets = useMemo(
    () => PROJECTS.map((_, i) => {
      let d = (i - current + total) % total
      if (d > total / 2) d -= total
      return d
    }),
    [current, total]
  )

  useEffect(() => {
    if (reduceMotion || paused || tabHidden || detailsOpen || total < 2) return
    timer.current = setInterval(next, AUTO_MS)
    return () => clearInterval(timer.current)
  }, [paused, tabHidden, detailsOpen, reduceMotion, total])

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  const featured = PROJECTS[current]

  return (
    <div
      className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_200px] md:grid-rows-[1fr_auto] md:gap-x-8"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="md:col-start-1 md:row-start-1">{intro}</div>

      <section className="runway-enter md:col-start-2 md:row-span-2 md:row-start-1" aria-roledescription="carousel" aria-label="Featured projects">
        <div className="relative h-[330px] overflow-hidden md:h-[400px]">
          {PROJECTS.map((project, i) => (
            <RunwayItem key={project.id} project={project} index={i} offset={offsets[i]} onSelect={setCurrent} />
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={prev} aria-label="Previous project" className="rounded-full border-2 border-ink px-4 py-1 font-bold">Prev</button>
          <button onClick={next} aria-label="Next project" className="rounded-full border-2 border-ink px-4 py-1 font-bold">Next</button>
        </div>
      </section>

      <div className="md:col-start-1 md:row-start-2">
        <ProjectCounter number={current + 1} onViewDetails={() => setDetailsOpen(true)} />
      </div>

      <div className="md:col-start-3 md:row-span-2 md:row-start-1">
        <ProjectRail key={featured.id} project={featured} onOpen={() => setDetailsOpen(true)} />
      </div>

      {detailsOpen && <ProjectModal project={featured} onClose={() => setDetailsOpen(false)} />}
    </div>
  )
}
