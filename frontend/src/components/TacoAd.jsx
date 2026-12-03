// Hard-shell taco seen from the side, in shell coordinates (rotated as a whole in the SVG).
const MEAT = [[30, 78, 5], [52, 74, 5], [74, 72, 5], [98, 70, 5], [122, 70, 5], [146, 72, 5], [168, 76, 5]]
const LETTUCE = ['M20 66 q10 -18 22 -6 q8 -14 18 -2', 'M54 52 q10 -18 22 -6 q10 -14 20 -2', 'M96 44 q10 -16 22 -4 q10 -12 20 0',
  'M138 46 q10 -14 20 -2 q8 -10 16 4', 'M34 58 q8 -10 16 -2', 'M76 50 q8 -12 18 -2', 'M120 48 q8 -10 16 0', 'M158 56 q8 -8 16 4']
const TOMATOES = [[36, 50, 12], [62, 40, -10], [92, 34, 18], [122, 32, -6], [150, 38, 25], [172, 50, -15], [76, 54, 30], [136, 50, 8]]
const ONIONS = [[50, 42, 10], [106, 38, -15], [138, 36, 20], [24, 58, 5], [164, 44, -8], [84, 40, 12]]
const CHEESE = ['M30 56 l12 -7', 'M48 48 l10 -10', 'M70 44 l12 -8', 'M98 42 l-8 -10', 'M112 40 l12 -8', 'M128 44 l-8 -10',
  'M144 44 l12 -6', 'M160 50 l-6 -10', 'M178 58 l8 -6', 'M58 58 l10 -6']
const SPECKLES = [[40, 94, 3], [58, 108, 2.5], [76, 98, 2], [92, 118, 3], [110, 104, 2.5], [128, 116, 2], [146, 100, 3],
  [162, 90, 2], [70, 126, 2], [104, 134, 2.5], [124, 92, 2], [52, 90, 2], [138, 128, 2], [86, 138, 2]]

/** Home page sidebar ad for Taco Tormenta, a fictional Ocean Drive taqueria (own drawing, no real brand). */
export function TacoAd() {
  return (
    <aside className="ad taco" aria-label="Advertisement: Taco Tormenta">
      <svg className="taco-art" viewBox="0 0 200 165" role="img" aria-label="Drawing of a hard-shell taco">
        <defs>
          <linearGradient id="taco-shell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbd660" />
            <stop offset=".6" stopColor="#f0b83a" />
            <stop offset="1" stopColor="#d9962a" />
          </linearGradient>
        </defs>
        <ellipse cx="104" cy="154" rx="70" ry="6" fill="#000" opacity=".25" />
        <g transform="translate(0 8) rotate(-16 100 85)">
          {/* Back wall of the shell, behind the fillings. */}
          <path d="M4 60 A96 88 0 0 0 196 60 Z" fill="#e3a534" stroke="#b97a22" strokeWidth="3" strokeLinejoin="round" />
          {/* Fillings: a little ground beef under lettuce, tomato, onion and shredded cheese. */}
          <path d="M14 84 C22 68 50 64 76 66 C100 60 128 60 150 62 C170 64 184 72 188 84 Z" fill="#7b3f1e" />
          {MEAT.map(([x, y, r], i) => <circle key={`m${i}`} cx={x} cy={y} r={r} fill={i % 2 ? '#8e4a22' : '#6a3417'} />)}
          <path d="M18 74 C24 54 48 44 72 46 C94 36 126 36 148 42 C168 46 182 58 186 74 C150 66 54 66 18 74 Z" fill="#8fd05a" stroke="#5fa83c" strokeWidth="2" strokeLinejoin="round" />
          <g fill="none" strokeLinecap="round" strokeWidth="6">
            {LETTUCE.map((d, i) => <path key={`l${i}`} d={d} stroke={i % 2 ? '#7cc24f' : '#a9dc6e'} />)}
          </g>
          {TOMATOES.map(([x, y, a], i) => (
            <g key={`t${i}`} transform={`rotate(${a} ${x} ${y})`}>
              <rect x={x - 7} y={y - 7} width="14" height="14" rx="3" fill="#e2362b" />
              <rect x={x - 4} y={y - 5} width="5" height="4" rx="1" fill="#f58a7f" />
            </g>
          ))}
          {ONIONS.map(([x, y, a], i) => (
            <rect key={`o${i}`} x={x - 5} y={y - 5} width="10" height="10" rx="2" fill="#f7f2e6" stroke="#e2dccb" transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <g stroke="#f5a316" strokeWidth="3" strokeLinecap="round">
            {CHEESE.map((d, i) => <path key={`c${i}`} d={d} />)}
          </g>
          {/* Front wall of the shell, with a fried, speckled surface. */}
          <path d="M12 82 A88 72 0 0 0 188 82 Z" fill="url(#taco-shell)" stroke="#b97a22" strokeWidth="3" strokeLinejoin="round" />
          <path d="M28 90 A72 56 0 0 0 172 90" fill="none" stroke="#fff1b0" strokeWidth="3.5" strokeLinecap="round" opacity=".55" />
          {SPECKLES.map(([x, y, r], i) => <circle key={`s${i}`} cx={x} cy={y} r={r} fill={i % 3 ? '#c9862a' : '#fde08a'} opacity=".75" />)}
        </g>
      </svg>
      <div className="taco-copy">
        <b>Taco Tormenta</b>
        <span>Category 5 flavor on Ocean Drive.</span>
        <small>Open until 3 a.m. Free churro with your VCIU ID.* <em>*While the churro lasts.</em></small>
      </div>
      <span className="taco-cta">Hurricane plan: stay in, order out.</span>
    </aside>
  )
}
