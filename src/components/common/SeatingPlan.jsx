const CHAIRS = 9

/** A round-table seating plan with one chair missing. Used on the 404 page. */
export default function SeatingPlan({ className = '' }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" className={className}>
      <circle cx="200" cy="200" r="112" />
      <circle cx="200" cy="200" r="34" />
      {Array.from({ length: CHAIRS }, (_, index) => {
        const missing = index === 2
        return (
          <g key={index} transform={`rotate(${(index * 360) / CHAIRS} 200 200)`}>
            <circle cx="200" cy="112" r="15" />
            <path
              d="M180 74v-22q0-10 10-10h20q10 0 10 10v22z"
              strokeDasharray={missing ? '4 5' : undefined}
              transform={missing ? 'translate(16 -26) rotate(14 200 58)' : undefined}
            />
          </g>
        )
      })}
    </svg>
  )
}
