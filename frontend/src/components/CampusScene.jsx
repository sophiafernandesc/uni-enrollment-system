import { useId } from 'react'
import { Palm } from './Palm.jsx'

// Each campus gets a small illustrated "photo" (viewBox 320 × 140), in the style of the map and the postcard.
const SKIES = {
  'ocean-beach': ['#f28fa6', '#f8c886'],
  'little-havana': ['#f6c46a', '#fdebc2'],
  'leonida-keys': ['#7fd0cb', '#e9f7f4'],
  grassrivers: ['#a9d2a0', '#eef5dc'],
  'port-gellhorn': ['#2b1b4a', '#e0806a'],
  'mount-kalaga': ['#8e5fa8', '#f6c4a0'],
}

function OceanBeach() {
  return (
    <>
      <circle cx="250" cy="70" r="22" fill="#ffe08a" opacity=".85" />
      <rect y="88" width="320" height="20" fill="#36a6a0" />
      <rect y="108" width="320" height="32" fill="#f3e2b8" />
      <rect x="104" y="44" width="112" height="70" fill="#f9dcd6" stroke="#d98f8f" />
      <rect x="146" y="20" width="28" height="94" fill="#f4c0c4" stroke="#d98f8f" />
      <path d="M146 20 L160 8 L174 20 Z" fill="#36a6a0" />
      <path d="M104 58 H146 M174 58 H216 M104 86 H146 M174 86 H216" stroke="#7fd0cb" strokeWidth="3" />
      {[112, 124, 186, 198].map((x) => [66, 94].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="8" height="12" fill="#6fa9c4" />))}
      <rect x="154" y="32" width="12" height="40" fill="#152a40" opacity=".8" />
      <rect x="152" y="96" width="16" height="18" fill="#152a40" opacity=".8" />
      <Palm x="30" y="30" width="60" height="110" color="#2c5a4a" />
      <Palm x="236" y="44" width="50" height="96" color="#2c5a4a" />
    </>
  )
}

function LittleHavana() {
  const shops = [[20, '#f17e75', 'CAFECITO'], [116, '#36a6a0', 'LIBROS'], [212, '#e9a94b', 'DOMINÓ']]
  return (
    <>
      <rect y="118" width="320" height="22" fill="#cfc4b0" />
      {shops.map(([x, color, sign]) => (
        <g key={sign}>
          <rect x={x} y="40" width="88" height="80" fill="#fff6e6" stroke="#b9945a" />
          <rect x={x} y="40" width="88" height="16" fill={color} />
          <text x={x + 44} y="52" textAnchor="middle" className="scene-sign">{sign}</text>
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M${x + i * 14.6} 60 h14.6 l-2 10 h-10.6 z`} fill={i % 2 ? '#fff' : color} />
          ))}
          <rect x={x + 10} y="78" width="28" height="40" fill="#6fa9c4" />
          <rect x={x + 52} y="84" width="26" height="34" fill="#8f6d45" />
        </g>
      ))}
    </>
  )
}

function LeonidaKeys() {
  return (
    <>
      <circle cx="70" cy="56" r="18" fill="#ffe08a" />
      <rect y="76" width="320" height="64" fill="#36a6a0" />
      <path d="M0 96 H320 M0 112 H320 M0 128 H320" stroke="#7fd0cb" strokeWidth="2" strokeDasharray="22 14" />
      <ellipse cx="236" cy="80" rx="58" ry="8" fill="#f3e2b8" />
      <Palm x="222" y="14" width="40" height="70" color="#2c5a4a" />
      <rect x="150" y="70" width="70" height="5" fill="#8f6d45" />
      {[156, 172, 188, 204].map((x) => <rect key={x} x={x} y="74" width="3" height="18" fill="#6b5030" />)}
      <path d="M70 100 H134 L126 114 H80 Z" fill="#fff" stroke="#152a40" strokeWidth="1.5" />
      <rect x="92" y="88" width="22" height="12" fill="#152a40" />
      <path d="M103 88 V70" stroke="#152a40" strokeWidth="2" />
      <text x="102" y="111" textAnchor="middle" className="scene-hull">VCIU</text>
    </>
  )
}

function Grassrivers() {
  return (
    <>
      <rect y="82" width="320" height="58" fill="#7fb3a3" />
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} d={`M${i * 15 + 4} 86 l-4 -18 M${i * 15 + 4} 86 l0 -22 M${i * 15 + 4} 86 l4 -18`} stroke="#5b8c48" strokeWidth="2" strokeLinecap="round" />
      ))}
      <path d="M150 112 H250 L240 124 H156 Z" fill="#f4f0e7" stroke="#152a40" strokeWidth="1.5" />
      <rect x="176" y="100" width="14" height="12" fill="#f17e75" />
      <circle cx="226" cy="96" r="16" fill="none" stroke="#152a40" strokeWidth="2" />
      <path d="M226 82 V110 M212 96 H240" stroke="#152a40" strokeWidth="1.5" />
      <path d="M232 112 V96" stroke="#152a40" strokeWidth="2" />
      <g fill="#3f5f3a">
        <ellipse cx="72" cy="118" rx="22" ry="4" />
        <circle cx="62" cy="114" r="3.5" />
        <circle cx="72" cy="114" r="3.5" />
      </g>
      <circle cx="62" cy="113" r="1.2" fill="#ffe08a" />
      <circle cx="72" cy="113" r="1.2" fill="#ffe08a" />
    </>
  )
}

function PortGellhorn() {
  const containers = [[30, 96, '#f17e75'], [64, 96, '#36a6a0'], [98, 96, '#efcb79'], [47, 80, '#8e5fa8'], [81, 80, '#c9785a']]
  return (
    <>
      <rect y="112" width="320" height="28" fill="#1b3e5c" />
      <rect y="104" width="150" height="8" fill="#6b5a52" />
      {containers.map(([x, y, color]) => <rect key={`${x}-${y}`} x={x} y={y} width="32" height="16" fill={color} stroke="#152a40" />)}
      <path d="M180 112 V30 M216 112 V30 M170 30 H290 M180 50 L216 30 M290 30 V44" stroke="#efcb79" strokeWidth="4" fill="none" />
      <path d="M262 30 V70" stroke="#efcb79" strokeWidth="1.5" />
      <rect x="252" y="70" width="20" height="10" fill="#f17e75" />
      <path d="M160 112 H310 L298 128 H168 Z" fill="#2c4d70" />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={40 + i * 60} cy="20" r="1.5" fill="#fff" opacity=".7" />)}
    </>
  )
}

function MountKalaga() {
  return (
    <>
      <circle cx="240" cy="60" r="20" fill="#ffe08a" opacity=".9" />
      <path d="M0 110 L70 40 L120 84 L180 30 L260 100 L320 70 V140 H0 Z" fill="#6b3f8a" />
      <path d="M0 122 L90 76 L160 110 L240 80 L320 112 V140 H0 Z" fill="#4b7a5a" />
      <path d="M180 30 L168 44 L180 40 L192 44 Z M70 40 L60 50 L70 47 L80 50 Z" fill="#fff8ea" />
      <path d="M40 140 C 80 126, 70 116, 120 108 S 170 96, 200 92" fill="none" stroke="#f4f0e7" strokeWidth="2.5" strokeDasharray="6 5" />
      <path d="M212 116 L230 92 L248 116 Z" fill="#f17e75" stroke="#152a40" strokeWidth="1.5" />
      <path d="M230 92 V116" stroke="#152a40" strokeWidth="1.5" />
    </>
  )
}

const SCENES = {
  'ocean-beach': OceanBeach,
  'little-havana': LittleHavana,
  'leonida-keys': LeonidaKeys,
  grassrivers: Grassrivers,
  'port-gellhorn': PortGellhorn,
  'mount-kalaga': MountKalaga,
}

/** Illustrated view of a campus. Decorative: the card next to it already names the place. */
export function CampusScene({ slug }) {
  const sky = `scene-sky-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const Scene = SCENES[slug]
  const [top, bottom] = SKIES[slug]
  return (
    <svg className="campus-scene" viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill={`url(#${sky})`} />
      <Scene />
    </svg>
  )
}
