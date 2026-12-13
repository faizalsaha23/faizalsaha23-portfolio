import { useState } from 'react'

// Side cards for the featured project. Each one can be "saved" with the heart (toggle in an array).
export default function ProjectRail({ project, onOpen }) {
  const [saved, setSaved] = useState([])
  const items = [...project.tags, project.category].slice(0, 3)

  const toggleSaved = (key) =>
    setSaved((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))

  return (
    <div className="flex snap-x gap-3 overflow-x-auto pb-2 md:snap-none md:flex-col md:overflow-visible">
      {items.map((label, i) => {
        const key = `${project.id}-${label}`
        const isSaved = saved.includes(key)
        return (
          <div key={key} className="rail-card relative min-w-[160px] shrink-0 snap-start rounded-xl border-2 border-ink bg-card p-3 pt-9 md:min-w-0"
            style={{ animationDelay: `${i * 120}ms` }}>
            <button onClick={() => toggleSaved(key)} aria-pressed={isSaved} aria-label={`Save ${label}`}
              className="absolute left-3 top-2 text-lg text-coral">{isSaved ? '♥' : '♡'}</button>
            <p className="font-bold">{label}</p>
            <p className="text-xs text-muted">{project.title}</p>
            <button onClick={onOpen} aria-label={`Open ${project.title} details`}
              className="absolute bottom-2 right-3 text-xl font-bold">+</button>
          </div>
        )
      })}
    </div>
  )
}
