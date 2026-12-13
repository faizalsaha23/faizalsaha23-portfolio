import { PROFILE, SKILLS } from '../data/portfolio'

function SkillGroup({ group, items }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold">{group}</h3>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map(({ id, name }) => (
          <li key={id} className="rounded-full border-2 border-ink bg-card px-3 py-1 text-sm font-medium">{name}</li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  const groups = [...new Set(SKILLS.map((s) => s.group))]

  return (
    <section id="about" className="bg-sea text-bg" style={{ color: '#FFF4DC' }}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-extrabold md:text-5xl">About me</h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed">{PROFILE.about}</p>
        </div>
        <div className="space-y-6 rounded-2xl bg-bg p-6 text-ink">
          {groups.map((group) => (
            <SkillGroup key={group} group={group} items={SKILLS.filter((s) => s.group === group)} />
          ))}
        </div>
      </div>
    </section>
  )
}
