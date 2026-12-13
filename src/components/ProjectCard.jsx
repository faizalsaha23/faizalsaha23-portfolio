import PosterArt from './PosterArt'

export default function ProjectCard({ project, onOpen }) {
  const { title, category, summary, tags, film, tag, link, repo } = project

  return (
    <article data-film={film} data-tag={tag} className="flex flex-col rounded-2xl border-2 border-ink bg-card p-6">
      <PosterArt film={film} tag={tag} card />
      <p className="text-sm font-bold text-sea">{category}</p>
      <h3 className="mt-1 font-display text-2xl font-bold">{title}</h3>
      <p className="mt-3 flex-1 text-muted">{summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-[#0B2A3C]">{t}</li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button onClick={() => onOpen(project)} className="rounded-full border-2 border-ink px-4 py-2 text-sm font-bold hover:bg-ink hover:text-bg">View details</button>
        {link && <a href={link} target="_blank" rel="noreferrer" className="text-sm font-bold underline underline-offset-4">Live site</a>}
        {repo && <a href={repo} target="_blank" rel="noreferrer" className="text-sm font-bold underline underline-offset-4">Code</a>}
      </div>
    </article>
  )
}
