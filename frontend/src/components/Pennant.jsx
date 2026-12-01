import { useId } from 'react'
import { Palm } from './Palm.jsx'

/** VCIU Flamingos pennant: sunset and palms over navy felt, coral letters, striped tip. */
export function Pennant({ label = 'Flamingos', ...props }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sky = `pennant-sky-${id}`
  const clip = `pennant-clip-${id}`
  const shape = 'M14 16 H146 V250 L80 290 L14 250 Z'
  return (
    <svg viewBox="0 0 160 300" role="img" aria-label={`VCIU ${label} pennant`} {...props}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f28fa6" />
          <stop offset=".6" stopColor="#f6a487" />
          <stop offset="1" stopColor="#f8c886" />
        </linearGradient>
        <clipPath id={clip}><path d={shape} /></clipPath>
      </defs>
      <path d={shape} fill="#152a40" />
      <g clipPath={`url(#${clip})`}>
        <rect x="24" y="26" width="112" height="128" rx="3" fill={`url(#${sky})`} />
        <circle cx="80" cy="132" r="26" fill="#ffe08a" opacity=".85" />
        <rect x="24" y="134" width="112" height="20" fill="#36a6a0" />
        <path d="M24 140 H136 M24 146 H136" stroke="#7fd0cb" strokeWidth="1.5" />
        <Palm x="18" y="34" width="62" height="120" color="#152a40" />
        <Palm x="88" y="64" width="44" height="90" color="#152a40" />
        <path d="M0 236 L80 276 L160 236" fill="none" stroke="#f17e75" strokeWidth="9" />
        <path d="M0 250 L80 290 L160 250" fill="none" stroke="#36a6a0" strokeWidth="9" />
        <path d="M0 243 L80 283 L160 243" fill="none" stroke="#f4f0e7" strokeWidth="4" />
      </g>
      <text x="80" y="208" textAnchor="middle" className="pennant-title">VCIU</text>
      <text x="80" y="230" textAnchor="middle" className="pennant-sub">{label}</text>
      <rect x="2" y="6" width="156" height="10" rx="5" fill="#d9a33f" />
      <circle cx="6" cy="11" r="6" fill="#efcb79" />
      <circle cx="154" cy="11" r="6" fill="#efcb79" />
    </svg>
  )
}
