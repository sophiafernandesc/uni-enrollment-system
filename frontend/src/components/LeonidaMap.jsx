import { useId } from 'react'
import { CAMPUSES } from '../content/campuses.js'

const WIDTH = 640
const HEIGHT = 520
const MAIN_CAMPUS = 'ocean-beach'

// Hand-drawn outline of Leonida (not to scale). Points run clockwise and are smoothed into curves.
const COAST = [
  [-30, -30], [300, -30], [488, -30], [504, -6], [512, 60], [524, 140], [540, 222], [552, 290], [556, 340],
  [548, 392], [530, 428], [504, 448], [474, 454], [450, 436], [432, 400], [414, 346], [396, 290], [376, 232],
  [348, 182], [310, 150], [260, 140], [204, 144], [146, 138], [86, 148], [24, 152], [-30, 152], [-30, 60],
]
const MARSH = [[440, 372], [488, 360], [522, 384], [516, 424], [488, 444], [458, 438], [442, 404]]
const COAST_ROAD = [[534, 362], [542, 300], [532, 220], [516, 130], [506, 10]]
const CROSS_ROAD = [[530, 352], [468, 318], [412, 234], [336, 158], [244, 132], [176, 128]]
const KEYS_ARC = { from: [492, 466], via: [440, 506], to: [360, 500] }
const KEYS_STEPS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
const MOUNTAINS = [[296, 72, 1], [338, 60, 1.25], [364, 80, 0.85]]

const round = (n) => Math.round(n * 10) / 10

/** Catmull-Rom spline through the points, as an SVG path. */
function smooth(points, closed = true) {
  const n = points.length
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.min(Math.max(i, 0), n - 1)])
  let d = `M${points[0].join(' ')}`
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6].map(round)
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6].map(round)
    d += ` C${c1.join(' ')} ${c2.join(' ')} ${p2.join(' ')}`
  }
  return closed ? `${d}Z` : d
}

function keysPoint(t) {
  const { from, via, to } = KEYS_ARC
  const mix = (i) => (1 - t) ** 2 * from[i] + 2 * (1 - t) * t * via[i] + t ** 2 * to[i]
  return [mix(0), mix(1)]
}

const COAST_PATH = smooth(COAST)
const MARSH_PATH = smooth(MARSH)
const KEYS_ROAD = `M530 372 L${KEYS_ARC.from.join(' ')} Q${KEYS_ARC.via.join(' ')} ${KEYS_ARC.to.join(' ')}`

/** Illustrated campus map of Leonida. Pins are buttons; `onSelect` receives the campus slug. */
export function LeonidaMap({ selected, onSelect }) {
  // ids end up inside url(#...), so keep only characters that are safe there (same as Crest).
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ids = { waves: `${id}-waves`, marsh: `${id}-marsh`, title: `${id}-title` }

  return (
    <figure className="leonida-map">
      <div className="map-canvas">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-labelledby={ids.title}>
          <title id={ids.title}>Illustrated map of Leonida with VCIU's six campuses</title>
          <defs>
            <pattern id={ids.waves} width="28" height="14" patternUnits="userSpaceOnUse">
              <path d="M2 9 q5 -5 10 0 t10 0" fill="none" stroke="#8fcac4" strokeWidth="1.2" />
            </pattern>
            <pattern id={ids.marsh} width="16" height="14" patternUnits="userSpaceOnUse">
              <path d="M4 12 l-2 -6 M4 12 v-7 M4 12 l2 -6 M12 6 l-1.5 -4 M12 6 v-5 M12 6 l1.5 -4" stroke="#6f9a52" strokeWidth="1" strokeLinecap="round" />
            </pattern>
          </defs>

          <rect width={WIDTH} height={HEIGHT} fill="#bfe3df" />
          <rect width={WIDTH} height={HEIGHT} fill={`url(#${ids.waves})`} opacity=".7" />

          <g className="map-sun" transform="translate(594 58)">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-3 -24 L0 -40 L3 -24 Z" fill="#f4a65b" opacity=".8" transform={`rotate(${i * 30})`} />
            ))}
            <circle r="20" fill="#f6c46a" stroke="#f4a65b" strokeWidth="2" />
          </g>

          <path d={COAST_PATH} fill="none" stroke="#e3f3f0" strokeWidth="10" strokeLinejoin="round" />
          <path d={COAST_PATH} fill="#f6e7c4" stroke="#b9945a" strokeWidth="1.5" />
          <ellipse cx="572" cy="340" rx="5" ry="44" transform="rotate(6 572 340)" fill="#f6e7c4" stroke="#b9945a" strokeWidth="1.5" />
          {KEYS_STEPS.map((t) => {
            const [x, y] = keysPoint(t)
            const size = 6 + ((t * 10) % 3) * 2
            return <ellipse key={t} cx={round(x)} cy={round(y)} rx={size} ry="3" transform={`rotate(${round(-24 + t * 30)} ${round(x)} ${round(y)})`} fill="#f6e7c4" stroke="#b9945a" strokeWidth="1.2" />
          })}

          <path d={MARSH_PATH} fill="#d6e6b6" />
          <path d={MARSH_PATH} fill={`url(#${ids.marsh})`} />
          <ellipse cx="478" cy="262" rx="22" ry="18" fill="#bfe3df" stroke="#8fcac4" strokeWidth="1.5" />

          {MOUNTAINS.map(([x, y, scale]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
              <path d="M-18 12 L0 -14 L18 12 Z" fill="#c9a77a" stroke="#8f6d45" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M0 -14 L-5 -6 L0 -8 L5 -6 Z" fill="#fff8ea" />
            </g>
          ))}

          <g fill="none" stroke="#d9876a" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round">
            <path d={smooth(COAST_ROAD, false)} />
            <path d={smooth(CROSS_ROAD, false)} />
            <path d={KEYS_ROAD} />
          </g>

          <g className="map-region">
            <text x="506" y="330" textAnchor="end">Vice City</text>
            <text x="480" y="438" textAnchor="middle">Grassrivers</text>
            <text x="398" y="478" textAnchor="end">Leonida Keys</text>
            <text x="176" y="164" textAnchor="middle">Port Gellhorn</text>
            <text x="330" y="106" textAnchor="middle">Mount Kalaga</text>
            <text x="404" y="198" textAnchor="middle">Ambrosia</text>
          </g>
          <g className="map-water">
            <text x="478" y="236" textAnchor="middle" fontSize="10">Lake Leonida</text>
            <text x="300" y="300" textAnchor="middle" fontSize="22">The Gulf</text>
            <text x="606" y="250" textAnchor="middle" fontSize="20" transform="rotate(90 606 250)">Atlantic Ocean</text>
          </g>
          <text className="map-note-top" x="250" y="22" textAnchor="middle">↑ Rest of the USA (allegedly)</text>

          <g className="map-cartouche" transform="translate(30 196)">
            <rect width="226" height="80" rx="6" fill="#152a40" stroke="#efcb79" strokeWidth="2" />
            <rect x="5" y="5" width="216" height="70" rx="4" fill="none" stroke="#efcb79" strokeWidth=".8" />
            <text x="113" y="38" textAnchor="middle" className="map-cartouche-title">Leonida</text>
            <text x="113" y="58" textAnchor="middle" className="map-cartouche-sub">Official campus map · VCIU · Est. 1987</text>
          </g>

          <g className="map-compass" transform="translate(84 440)">
            <circle r="30" fill="#fff8ea" stroke="#152a40" strokeWidth="1.2" />
            <path d="M0 -38 L6 -6 L0 0 L-6 -6 Z M0 38 L-6 6 L0 0 L6 6 Z" fill="#152a40" />
            <path d="M-38 0 L-6 -6 L0 0 L-6 6 Z M38 0 L6 6 L0 0 L6 -6 Z" fill="#f17e75" />
            <text y="-42" textAnchor="middle">N</text>
          </g>

          <rect x="5" y="5" width={WIDTH - 10} height={HEIGHT - 10} fill="none" stroke="#efcb79" strokeWidth="3" />
          <rect x="11" y="11" width={WIDTH - 22} height={HEIGHT - 22} fill="none" stroke="#152a40" strokeWidth="1" />
        </svg>

        {CAMPUSES.map((campus) => {
          const { x, y } = campus.pin
          const align = x > 470 ? 'end' : x < 200 ? 'start' : ''
          const main = campus.slug === MAIN_CAMPUS
          return (
            <button
              key={campus.slug}
              type="button"
              className={`map-pin ${campus.tone} ${align} ${main ? 'main' : ''}`}
              style={{ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` }}
              aria-label={`${campus.name}, ${campus.region}`}
              aria-pressed={campus.slug === selected}
              onClick={() => onSelect(campus.slug)}
            >
              <svg viewBox="-12 -32 24 33" aria-hidden="true">
                <path d="M0 0 C-3 -7 -11 -12 -11 -21 A11 11 0 1 1 11 -21 C11 -12 3 -7 0 0 Z" />
                <circle cy="-21" r="4.5" />
              </svg>
              <span className="map-pin-label">
                {campus.name}
                {main && <small>VCIU · You are here</small>}
              </span>
            </button>
          )
        })}
      </div>
      <figcaption>Map not to scale. Gators not shown.</figcaption>
    </figure>
  )
}
