// "PROJECT 01" counter whose digits roll like an odometer when the number changes
function Digit({ value }) {
  return (
    <span className="odo" aria-hidden="true">
      <div style={{ transform: `translateY(-${value}em)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
      </div>
    </span>
  )
}

export default function ProjectCounter({ number, onViewDetails }) {
  const digits = String(number).padStart(2, '0').split('').map(Number)

  return (
    <div>
      <p className="font-display text-6xl font-extrabold md:text-7xl" style={{ lineHeight: 1 }}>
        <span className="mr-3 text-2xl md:text-3xl">PROJECT</span>
        {digits.map((d, i) => <Digit key={i} value={d} />)}
      </p>
      <p className="sr-only" aria-live="polite">Project {number}</p>
      <button onClick={onViewDetails} className="mt-3 text-sm font-bold underline underline-offset-4">View details</button>
    </div>
  )
}
