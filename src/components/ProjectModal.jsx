import { useEffect } from 'react'

// Details view. Closes with the Close button, a click outside, or the Escape key.
export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const { title, details, tags, link, repo } = project

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title"
        className="w-full max-w-lg rounded-2xl border-2 border-ink bg-bg p-6" onClick={(e) => e.stopPropagation()}>
        <h3 id="modal-title" className="font-display text-3xl font-bold">{title}</h3>
        <p className="mt-4 leading-relaxed">{details}</p>
        <p className="mt-4 text-sm text-muted">Made with: {tags.join(', ')}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {link && <a href={link} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-5 py-2 font-bold text-bg hover:bg-coral hover:text-ink">Open live site</a>}
          {repo && <a href={repo} target="_blank" rel="noreferrer" className="rounded-full border-2 border-ink px-5 py-2 font-bold">View code</a>}
          <button onClick={onClose} className="rounded-full px-5 py-2 font-bold underline">Close</button>
        </div>
      </div>
    </div>
  )
}
