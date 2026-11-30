import { Link } from 'react-router'
import campus from '../assets/campus.jpg'
import deco from '../assets/deco-flamingo.png'
import { PublicLayout } from '../components/PublicLayout.jsx'

const NEWS = [
  { month: 'Nov', day: 23, title: 'Spring 2027 registration is open', text: 'Sign in to PalmNet to choose four courses and up to two alternates. Registration closes December 11.' },
  { month: 'Nov', day: 18, title: 'VCIU ranked #1 in Leonida for sunlight per student', text: 'The Office of Rankings celebrated with a ribbon cutting at the pool.' },
  { month: 'Nov', day: 9, title: 'A reminder from Campus Security', text: 'The marina is not student parking. Vessels left at Dock C after 10 p.m. will be towed, again.' },
]

export function HomePage() {
  return (
    <PublicLayout>
      <section className="hero" style={{ backgroundImage: `url(${campus})` }}>
        <div className="wrap">
          <h1>Discover your future<br />in Vice City.</h1>
          <p className="tagline">Your future has a place in the sun.</p>
          <p>Programs in languages, international relations and business on our Ocean Beach campus.</p>
          <div className="actions">
            <Link className="btn lg" to="/login">Sign in to PalmNet</Link>
            <a className="btn plain lg" href="#programs">View programs</a>
          </div>
          <p className="fine">Accredited since 1987.* &nbsp;*Renewal paperwork in progress.</p>
        </div>
      </section>
      <div className="quick">
        <div><b>Programs</b><span>Languages and business</span></div>
        <div><b>Language Center</b><span>Little Havana campus</span></div>
        <div><b>Academic Calendar</b><span>Spring 2027 · classes start Jan 11</span></div>
        <div><b>Contact</b><span>(305) 555-0187</span></div>
      </div>
      <div className="wrap home-body">
        <div className="col">
          <section className="panel" id="news">
            <h2>Campus News</h2>
            <div className="panel-body news">
              {NEWS.map((item) => (
                <article key={item.title}>
                  <div className="date">{item.month}<b>{item.day}</b></div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="panel" id="programs">
            <h2 className="coral">Featured Programs</h2>
            <div className="panel-body">
              <p><b>B.A. International Languages</b> · 120 credits · Spanish, French, Portuguese and English for global careers.</p>
              <p><b>B.S. International Business</b> · 124 credits · Trade, logistics and finance in the gateway to the Caribbean. Business Ethics remains an elective.</p>
            </div>
          </section>
        </div>
        <aside className="col">
          <section className="panel">
            <h2 className="navy">From the Dean</h2>
            <div className="panel-body">
              <p className="quote">“Our graduates go everywhere. Some of them even come back.”</p>
              <small className="muted">Dr. Lorraine Castellano, Dean of Students</small>
            </div>
          </section>
          <section className="panel" id="athletics">
            <h2 className="pink">Go Flamingos!</h2>
            <div className="panel-body mascot-row">
              <img src={deco} alt="Deco the Flamingo, VCIU's mascot, in sunglasses and a navy VCIU sweater" />
              <div>
                <b>Homecoming Game</b>
                <span>Flamingos vs. Leonida State Gators</span>
                <span>Sat, Dec 5 · Deco Field</span>
              </div>
            </div>
          </section>
          <div className="ad autos">
            <b>Sunshine Autos</b>
            <span>Official sponsor of Parking Lot B</span>
            <small>Student financing. Minimal questions asked.</small>
          </div>
          <div className="ad cu">
            <b>Flamingo Federal Credit Union</b>
            <span>Student loans with a smile.*</span>
            <small>*Smile not included. Rates subject to mood.</small>
          </div>
        </aside>
      </div>
    </PublicLayout>
  )
}
