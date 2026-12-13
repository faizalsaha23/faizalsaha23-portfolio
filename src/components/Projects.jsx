import { useMemo, useState } from 'react'
import { PROJECTS } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import GithubRepos from './GithubRepos'

const CATEGORIES = ['All', ...new Set(PROJECTS.map((p) => p.category))]

export default function Projects() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)

  // Recomputed only when the filter or the search text changes
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)))
    )
  }, [category, query])

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-4xl font-extrabold md:text-5xl">Projects</h2>
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
              className={`rounded-full border-2 border-ink px-4 py-1 text-sm font-bold ${category === c ? 'bg-ink text-bg' : ''}`}>
              {c}
            </button>
          ))}
        </div>
        <label className="block">
          <span className="sr-only">Search projects</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or tech"
            className="w-full rounded-full border-2 border-ink bg-card px-4 py-2 md:w-64" />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted">No projects match. Clear the search or pick All.</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelected} />
          ))}
        </div>
      )}

      <GithubRepos />
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
