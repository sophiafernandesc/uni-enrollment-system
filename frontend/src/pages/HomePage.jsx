import { useState } from 'react'
import { Link } from 'react-router'
import campus from '../assets/campus.jpg'
import deco from '../assets/deco-flamingo.svg'
import { Ads } from '../components/Ads.jsx'
import { CampusCard } from '../components/CampusCard.jsx'
import { LeonidaMap } from '../components/LeonidaMap.jsx'
import { NewsList } from '../components/NewsList.jsx'
import { Postcard } from '../components/Postcard.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { WeatherWidget } from '../components/WeatherWidget.jsx'
import { CAMPUSES } from '../content/campuses.js'
import { latestNews } from '../content/news.js'

export function HomePage() {
  const [selected, setSelected] = useState('ocean-beach')
  const selectedCampus = CAMPUSES.find((c) => c.slug === selected)

  return (
    <PublicLayout>
      <section className="hero" style={{ backgroundImage: `url(${campus})` }}>
        <div className="wrap">
          <p className="kicker">Est. 1987 · Ocean Beach, Leonida</p>
          <h1>Discover your future<br />in Vice City.</h1>
          <p className="tagline">Your future has a place in the sun. <small>Sunscreen sold separately.</small></p>
          <p>Business, languages, technology and marine science on six campuses, from Ocean Beach to the Leonida Keys.</p>
          <div className="actions">
            <Link className="btn lg" to="/login">Sign in to PalmNet</Link>
            <Link className="btn plain lg" to="/programs">View programs</Link>
          </div>
          <p className="fine">Accredited since 1987.* &nbsp;*Renewal paperwork in progress.</p>
        </div>
      </section>

      <div className="quick">
        <Link to="/programs"><b>Programs</b><span>8 bachelor's degrees in 5 schools</span></Link>
        <Link to="/campuses"><b>Campuses</b><span>From Vice City to the Keys</span></Link>
        <Link to="/news/spring-2027-registration"><b>Registration</b><span>Spring 2027 · closes Dec 11</span></Link>
        <Link to="/athletics"><b>Go Flamingos</b><span>Swamp Bowl · Sat, Dec 5</span></Link>
      </div>

      <div className="wrap">
        <Postcard />
      </div>

      <div className="wrap home-body">
        <div className="col">
          <section className="panel">
            <h2>Campus News <Link className="panel-link" to="/news">All news ›</Link></h2>
            <div className="panel-body">
              <NewsList items={latestNews(4)} />
            </div>
          </section>

          <section className="panel">
            <h2 className="coral">Six campuses across Leonida <Link className="panel-link" to="/campuses">Campus guide ›</Link></h2>
            <div className="panel-body map-split">
              <LeonidaMap selected={selected} onSelect={setSelected} />
              <div className="map-detail">
                <CampusCard campus={selectedCampus} />
                <p className="muted">Pick a pin to see the other campuses.</p>
              </div>
            </div>
          </section>

          <section className="panel">
            <h2 className="navy">Featured Programs <Link className="panel-link" to="/programs">All programs ›</Link></h2>
            <div className="panel-body">
              <p><b>B.A. International Languages</b> · 120 credits · Spanish, Portuguese, French and English, with classes at the Little Havana Language Center.</p>
              <p><b>B.S. International Business</b> · 124 credits · Trade and finance in the gateway to the Caribbean. Business Ethics remains an elective.</p>
              <p><b>B.S. Marine &amp; Wetland Science</b> · 124 credits · Reefs in the Keys, mangroves in Grassrivers, and Alligator Awareness 101.</p>
            </div>
          </section>
        </div>

        <aside className="col">
          <WeatherWidget />
          <section className="panel">
            <h2 className="navy">From the Dean</h2>
            <div className="panel-body">
              <p className="quote">“Our graduates go everywhere. Some of them even come back.”</p>
              <small className="muted">Dr. Lorraine Castellano, Dean of Students</small>
            </div>
          </section>
          <section className="panel">
            <h2 className="pink">Go Flamingos!</h2>
            <div className="panel-body mascot-row">
              <img src={deco} alt="Deco the Flamingo, VCIU's mascot, in sunglasses and a navy VCIU sweater" />
              <div>
                <b>The 37th Swamp Bowl</b>
                <span>Flamingos vs. Leonida State Gators</span>
                <span>Sat, Dec 5 · Deco Field</span>
                <Link to="/athletics">Schedule ›</Link>
              </div>
            </div>
          </section>
          <Ads />
        </aside>
      </div>
    </PublicLayout>
  )
}
