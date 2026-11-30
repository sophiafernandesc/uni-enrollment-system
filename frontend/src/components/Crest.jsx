import { useId } from 'react'

const LAUREL_LEAVES = [
  [10, 46, 2.8, 6.5, -12], [18, 50, 2.6, 5.8, 30], [8.5, 59, 2.8, 6.5, -25], [17, 64, 2.6, 5.8, 40],
  [10, 72, 2.8, 6.5, -40], [19.5, 77, 2.6, 5.8, 50], [14, 85, 2.8, 6.5, -55], [24, 88, 2.6, 5.8, 60],
]

function Laurel({ mirrored }) {
  return (
    <g transform={mirrored ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path d="M33 104 C 18 94, 9 72, 14 42" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {LAUREL_LEAVES.map(([cx, cy, rx, ry, angle]) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${angle} ${cx} ${cy})`} />
      ))}
    </g>
  )
}

/** The VCIU shield. Laurels and "EST. 1987" follow the text color (navy on light, cream on dark). */
export function Crest({ title = 'Vice City International University crest', ...props }) {
  // Several crests can share a page, so the gradient and clip ids must be unique.
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sky = `crest-sky-${id}`
  const clip = `crest-clip-${id}`
  return (
    <svg viewBox="0 0 120 132" role="img" aria-label={title} {...props}>
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F28FA6" />
          <stop offset=".55" stopColor="#F6A487" />
          <stop offset="1" stopColor="#F8C886" />
        </linearGradient>
        <clipPath id={clip}>
          <path d="M60 13 L92 23 V58 C92 80 79 96 60 106 C41 96 28 80 28 58 V23 Z" />
        </clipPath>
      </defs>
      <g fill="currentColor">
        <Laurel />
        <Laurel mirrored />
      </g>
      <path d="M60 5 L99 17 V58 C99 85 82 103 60 115 C38 103 21 85 21 58 V17 Z" fill="#152A40" stroke="#F4F0E7" strokeWidth="2" />
      <g clipPath={`url(#${clip})`}>
        <rect x="20" y="10" width="80" height="100" fill={`url(#${sky})`} />
        <circle cx="74" cy="72" r="11" fill="#FCD99A" />
        <rect x="20" y="72" width="80" height="40" fill="#36A6A0" />
        <rect x="20" y="77" width="80" height="1.6" fill="#7CCFC9" />
        <rect x="20" y="82" width="80" height="1.4" fill="#2C938D" />
        <path d="M49 92 C 47 78, 45 62, 49 42" fill="none" stroke="#152A40" strokeWidth="3.6" strokeLinecap="round" />
        <g fill="#152A40">
          <path d="M49 42 C 40 33, 29 34, 22 42 C 31 38, 40 38, 49 43 Z" />
          <path d="M49 42 C 58 32, 71 33, 79 41 C 70 37, 59 38, 49 43 Z" />
          <path d="M49 42 C 44 30, 36 25, 29 26 C 37 29, 43 34, 49 42 Z" />
          <path d="M49 42 C 55 28, 64 23, 72 25 C 63 27, 55 33, 49 42 Z" />
          <path d="M49 43 C 41 44, 34 51, 32 59 C 37 51, 43 47, 49 44 Z" />
          <path d="M49 43 C 57 44, 65 50, 67 58 C 62 51, 55 47, 49 44 Z" />
          <circle cx="47.5" cy="44.5" r="1.8" />
          <circle cx="51" cy="45.2" r="1.8" />
        </g>
      </g>
      <path d="M60 13 L92 23 V58 C92 80 79 96 60 106 C41 96 28 80 28 58 V23 Z" fill="none" stroke="#F4F0E7" strokeWidth="1.4" />
      <path d="M60 82 C 53 78, 44 78, 38 80 V96 C 44 94, 53 94, 60 98 Z" fill="#FBF6EC" stroke="#152A40" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M60 82 C 67 78, 76 78, 82 80 V96 C 76 94, 67 94, 60 98 Z" fill="#FBF6EC" stroke="#152A40" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M43 84 C 48 83, 53 83.5, 56 85 M43 88 C 48 87, 53 87.5, 56 89 M64 85 C 67 83.5, 72 83, 77 84 M64 89 C 67 87.5, 72 87, 77 88" fill="none" stroke="#9AA6B3" strokeWidth="1" />
      <path d="M6 100 H24 V116 H6 L11 108 Z" fill="#0D1C2C" />
      <path d="M114 100 H96 V116 H114 L109 108 Z" fill="#0D1C2C" />
      <path d="M16 96 H104 V113 H16 Z" fill="#152A40" stroke="#F4F0E7" strokeWidth="1.2" />
      <text x="60" y="109.5" textAnchor="middle" fontFamily="'DM Serif Display', Georgia, serif" fontSize="15" letterSpacing="1.5" fill="#F4F0E7">VCIU</text>
      <text x="60" y="127" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="600" fontSize="8" letterSpacing="1.6" fill="currentColor">EST. 1987</text>
    </svg>
  )
}
