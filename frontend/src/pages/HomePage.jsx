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
import { TacoAd } from '../components/TacoAd.jsx'
import { WeatherWidget } from '../components/WeatherWidget.jsx'
import { CAMPUSES } from '../content/campuses.js'
import { SCHOOLS } from '../content/programs.js'
import { latestNews } from '../content/news.js'

/** One program from each school, then the next ones, so the home page shows every school. */
const FEATURED = [
  ...SCHOOLS.map((school) => ({ ...school.programs[0], school: school.name })),
  ...SCHOOLS.flatMap((school) => school.programs.slice(1).map((program) => ({ ...program, school: school.name }))),
].slice(0, 6)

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
                <p className="muted">Pick a pin or a campus below.</p>
              </div>
            </div>
            <div className="panel-body campus-picks" role="group" aria-label="Campuses">
              {CAMPUSES.map((c) => (
                <button key={c.slug} type="button" className={`campus-pick ${c.tone}`} aria-pressed={c.slug === selected} onClick={() => setSelected(c.slug)}>
                  {c.name}
                </button>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2 className="navy">Featured Programs <Link className="panel-link" to="/programs">All programs ›</Link></h2>
            <div className="panel-body featured-programs">
              {FEATURED.map((program) => (
                <article key={program.name}>
                  <span className="featured-school">{program.school}</span>
                  <h3>{program.name}</h3>
                  <span className="featured-credits">{program.credits} credits</span>
                  <p>{program.text}</p>
                </article>
              ))}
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
          <TacoAd />
        </aside>
      </div>
    </PublicLayout>
  )
}
