import { Link } from 'react-router'
import { Crest } from './Crest.jsx'
import { ViceCitySign } from './ViceCitySign.jsx'

function Palm({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 220" aria-hidden="true">
      <path d="M62 220 C 60 170, 52 120, 66 64" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <path d="M66 64 C 40 44, 16 48, 2 70 C 24 58, 44 60, 66 70 Z" />
      <path d="M66 64 C 50 30, 24 20, 6 26 C 30 32, 48 46, 64 68 Z" />
      <path d="M66 64 C 74 30, 96 16, 118 20 C 96 30, 82 46, 68 68 Z" />
      <path d="M66 64 C 92 50, 112 60, 120 86 C 104 70, 86 66, 68 70 Z" />
      <path d="M66 64 C 60 40, 66 16, 80 4 C 74 24, 72 44, 70 66 Z" />
    </svg>
  )
}

/** "Greetings from Vice City" postcard on the home page: neon sign on the front, registration note on the back. */
export function Postcard() {
  return (
    <section className="postcard" aria-label="Greetings from Vice City">
      <div className="postcard-front">
        <Palm className="postcard-palm left" />
        <Palm className="postcard-palm right" />
        <p className="postcard-greet">Greetings from</p>
        <ViceCitySign />
      </div>
      <div className="postcard-back">
        <div className="postcard-stamps" aria-hidden="true">
          <div className="postmark"><span>Ocean Beach</span><b>1987</b><span>Leonida</span></div>
          <div className="stamp"><Crest /><span>87¢</span></div>
        </div>
        <p className="postcard-note">Wish you were enrolled.</p>
        <p className="postcard-text">Spring 2027 registration is open until December 11. Pick your first choices and alternates in PalmNet.</p>
        <Link className="btn teal" to="/login">Sign in to PalmNet</Link>
      </div>
    </section>
  )
}
