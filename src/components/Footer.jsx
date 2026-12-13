import { PROFILE, SOCIALS } from '../data/portfolio'

export default function Footer() {
  const links = [
    { id: 'github', label: 'GitHub', href: SOCIALS.github },
    { id: 'linkedin', label: 'LinkedIn', href: SOCIALS.linkedin },
    { id: 'email', label: 'Email', href: SOCIALS.email && `mailto:${SOCIALS.email}` },
  ].filter((l) => l.href) // hide links that are still empty

  return (
    <footer className="bg-sea" style={{ color: '#FFF4DC' }}>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-5 py-8 sm:flex-row sm:gap-6">
        <p className="text-sm">© 2026 {PROFILE.name}</p>
        <ul className="flex gap-5">
          {links.map(({ id, label, href }) => (
            <li key={id}>
              <a href={href} target={id === 'email' ? undefined : '_blank'} rel="noopener noreferrer" className="text-sm font-bold underline">{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
