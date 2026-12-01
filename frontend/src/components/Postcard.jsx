import { Link } from 'react-router'
import { Crest } from './Crest.jsx'
import { Palm } from './Palm.jsx'
import { ViceCitySign } from './ViceCitySign.jsx'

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
