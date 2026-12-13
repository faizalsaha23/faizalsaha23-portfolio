import PosterArt from './PosterArt'

// One poster in the rotating carousel. `offset` is its distance from the centered poster:
// 0 = centered, +1 = next, -1 = previous. CSS reads the custom properties to place and blur it.
const FALLBACK_COLORS = ['var(--sun)', 'var(--sea)', 'var(--coral)']

export default function RunwayItem({ project, index, offset, onSelect }) {
  const { title, category, tags, film, tag } = project
  const isCurrent = offset === 0
  const isVisible = Math.abs(offset) <= 1

  return (
    <button
      type="button"
      className="runway-item text-left"
      data-film={film}
      data-tag={tag}
      style={{
        '--d': offset,
        '--s': isCurrent ? 1 : 0.75,
        '--o': isVisible ? (isCurrent ? 1 : 0.6) : 0,
        '--b': isCurrent ? '0px' : '6px',
        zIndex: isCurrent ? 2 : 1,
        pointerEvents: isVisible ? 'auto' : 'none',
      }}
      onClick={() => !isCurrent && onSelect(index)}
      aria-label={isCurrent ? `Current project: ${title}` : `Show project: ${title}`}
      tabIndex={isVisible ? 0 : -1}
    >
      <div className="overflow-hidden rounded-2xl border-2 border-ink bg-card">
        <div className="flex h-44 items-center justify-center md:h-56" data-tag={tag}
          style={{ background: FALLBACK_COLORS[index % FALLBACK_COLORS.length] }}>
          <PosterArt film={film} tag={tag} />
          <span className="font-display text-7xl font-extrabold text-[#0B2A3C] md:text-8xl">{title.charAt(0)}</span>
        </div>
        <div className="p-4">
          <p className="text-sm font-bold text-sea">{category}</p>
          <h3 className="font-display text-xl font-bold md:text-2xl">{title}</h3>
          <p className="mt-1 text-sm text-muted">{tags.join(', ')}</p>
        </div>
      </div>
    </button>
  )
}
