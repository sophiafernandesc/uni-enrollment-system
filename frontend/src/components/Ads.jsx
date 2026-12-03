/** Sidebar ads from local Leonida businesses (all fictional), each with its own drawing. */
export function Ads() {
  return (
    <>
      <div className="ad autos">
        <Coupe />
        <b>Sunshine Autos</b>
        <span>Official sponsor of Parking Lot B</span>
        <small>Student financing. Minimal questions asked.</small>
      </div>
      <div className="ad airboat">
        <Airboat />
        <b>Grassrivers Airboat Tours</b>
        <span>Student discount with VCIU ID</span>
        <small>Life jackets extra. Gators included.</small>
      </div>
      <div className="ad cu">
        <PiggyBank />
        <b>Flamingo Federal Credit Union</b>
        <span>Student loans with a smile.*</span>
        <small>*Smile not included. Rates subject to mood.</small>
      </div>
    </>
  )
}

/** Teal coupe with speed lines, for Sunshine Autos. */
function Coupe() {
  return (
    <svg className="ad-art" viewBox="0 0 160 66" role="img" aria-label="Drawing of a car">
      <g stroke="#fff3c4" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <path d="M2 34 h14" />
        <path d="M6 42 h12" />
        <path d="M2 50 h10" />
      </g>
      <ellipse cx="86" cy="60" rx="66" ry="4" fill="#000" opacity=".18" />
      <path d="M20 50 C20 42 28 38 40 37 L58 35 C64 27 72 24 84 24 L96 24 C106 24 112 30 118 35 L140 38 C150 40 154 45 154 52 L154 56 L20 56 Z" fill="#36a6a0" stroke="#1d6e69" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M62 35 C67 29 74 27 84 27 L84 35 Z M90 27 L96 27 C103 27 108 31 112 35 L90 35 Z" fill="#cdeff0" />
      <rect x="24" y="44" width="128" height="3.5" rx="1.5" fill="#f4f0e7" />
      <circle cx="150" cy="44" r="2.8" fill="#ffe08a" />
      <circle cx="46" cy="56" r="10" fill="#152a40" />
      <circle cx="46" cy="56" r="4" fill="#f4f0e7" />
      <circle cx="128" cy="56" r="10" fill="#152a40" />
      <circle cx="128" cy="56" r="4" fill="#f4f0e7" />
    </svg>
  )
}

/** Airboat with its fan cage, sawgrass and a pair of gator eyes, for Grassrivers Airboat Tours. */
function Airboat() {
  return (
    <svg className="ad-art" viewBox="0 0 160 66" role="img" aria-label="Drawing of an airboat in the marsh">
      <path d="M0 54 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V66 H0 Z" fill="#4aa3b5" opacity=".7" />
      <g stroke="#5b8c48" strokeWidth="2.5" strokeLinecap="round">
        <path d="M140 54 l-4 -20" />
        <path d="M146 54 l2 -24" />
        <path d="M152 54 l6 -18" />
        <path d="M8 54 l-2 -16" />
      </g>
      <path d="M26 50 L118 50 L128 42 L30 42 Z" fill="#c9573f" stroke="#8a3a2a" strokeWidth="2" strokeLinejoin="round" />
      <rect x="66" y="24" width="4" height="18" fill="#2f4a1f" />
      <rect x="60" y="22" width="16" height="5" rx="2" fill="#2f4a1f" />
      <circle cx="40" cy="26" r="15" fill="none" stroke="#2f4a1f" strokeWidth="3" />
      <path d="M40 13 v26 M27 26 h26" stroke="#2f4a1f" strokeWidth="1.5" />
      <ellipse cx="40" cy="26" rx="4" ry="12" fill="#e3e8de" transform="rotate(30 40 26)" />
      <rect x="38" y="38" width="4" height="6" fill="#2f4a1f" />
      <g fill="#3f6b2c">
        <ellipse cx="102" cy="56" rx="5" ry="3" />
        <ellipse cx="112" cy="56" rx="5" ry="3" />
      </g>
      <circle cx="102" cy="55" r="1.6" fill="#ffe08a" />
      <circle cx="112" cy="55" r="1.6" fill="#ffe08a" />
    </svg>
  )
}

/** Flamingo-pink piggy bank with a coin, for Flamingo Federal Credit Union. */
function PiggyBank() {
  return (
    <svg className="ad-art" viewBox="0 0 160 66" role="img" aria-label="Drawing of a pink piggy bank">
      <circle cx="80" cy="10" r="8" fill="#efcb79" stroke="#c99a3a" strokeWidth="2" />
      <text x="80" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Georgia, serif" fill="#8a5a0b">$</text>
      <ellipse cx="80" cy="62" rx="36" ry="3" fill="#000" opacity=".12" />
      <path d="M50 38 q-10 -4 -8 -12" fill="none" stroke="#e07f97" strokeWidth="3" strokeLinecap="round" />
      <rect x="62" y="48" width="8" height="12" rx="3" fill="#e07f97" />
      <rect x="92" y="48" width="8" height="12" rx="3" fill="#e07f97" />
      <ellipse cx="80" cy="40" rx="32" ry="20" fill="#f4a3b5" stroke="#e07f97" strokeWidth="2" />
      <path d="M88 22 l6 -8 l4 10 z" fill="#f4a3b5" stroke="#e07f97" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="112" cy="40" rx="7" ry="8" fill="#f7bccb" stroke="#e07f97" strokeWidth="2" />
      <circle cx="110" cy="38" r="1.4" fill="#b0566c" />
      <circle cx="114" cy="42" r="1.4" fill="#b0566c" />
      <circle cx="100" cy="34" r="2" fill="#152a40" />
      <rect x="72" y="22" width="16" height="3" rx="1.5" fill="#b0566c" />
    </svg>
  )
}
