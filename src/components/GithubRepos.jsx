import { useEffect, useState } from 'react'
import { SOCIALS } from '../data/portfolio'

// Bonus: live data from the public GitHub API, with loading and error states
export default function GithubRepos() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const username = SOCIALS.github.split('/').pop()
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        if (!res.ok) throw new Error(`GitHub returned ${res.status}`)
        setRepos(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="mt-16">
      <h3 className="text-3xl text-sea">Latest on GitHub</h3>
      {loading && <p className="mt-3 text-muted">Loading repositories...</p>}
      {error && <p role="alert" className="mt-3 font-bold text-coral">Could not load repositories ({error}). Try refreshing the page.</p>}
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map(({ id, name, description, html_url, language }) => (
          <li key={id} className="rounded-xl border border-[#e9c46a]/50 bg-card p-5 backdrop-blur">
            <a href={html_url} target="_blank" rel="noopener noreferrer" className="text-lg font-bold underline-offset-4 hover:text-coral hover:underline">{name}</a>
            <p className="mt-1 text-sm text-muted">{description || 'No description yet.'}</p>
            {language && <p className="mt-2 text-xs font-bold text-sea">{language}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
