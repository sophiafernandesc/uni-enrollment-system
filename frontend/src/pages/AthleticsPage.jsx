import deco from '../assets/deco-flamingo.svg'
import { PageHeader } from '../components/PageHeader.jsx'
import { Pennant } from '../components/Pennant.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { SCHEDULE, STANDINGS, TEAMS } from '../content/athletics.js'
import { formatDay } from '../utils/format.js'

export function AthleticsPage() {
  const swampBowl = SCHEDULE.find((game) => game.note?.includes('Swamp Bowl'))

  return (
    <PublicLayout>
      <PageHeader title="Go Flamingos!" kicker="VCIU Athletics · Sun Coast Conference" crumbs={[{ label: 'Athletics' }]}>
        Stand tall. Stand pink. Stand on one leg if you have to.
      </PageHeader>
      <div className="wrap home-body">
        <div className="col">
          <section className="gameday" aria-labelledby="gameday-title">
            <Pennant className="gameday-pennant" />
            <div className="gameday-text">
              <p className="kicker">Game day · {formatDay(swampBowl.date)} · {swampBowl.place}</p>
              <h2 id="gameday-title">The 37th Swamp Bowl</h2>
              <p className="gameday-vs">Flamingos <span>vs.</span> {swampBowl.opponent}</p>
              <p>Homecoming week. Wear pink. Do not feed the opposing mascot.</p>
            </div>
            <div className="gameday-series"><b>18–18</b><span>All-time series</span></div>
          </section>

          <section className="panel">
            <h2 className="pink">Upcoming games</h2>
            <div className="panel-body flush table-wrap">
              <table className="grid">
                <thead><tr><th>Date</th><th>Sport</th><th>Opponent</th><th>Where</th></tr></thead>
                <tbody>
                  {SCHEDULE.map((game) => (
                    <tr key={`${game.date}-${game.sport}`}>
                      <td className="tabular">{formatDay(game.date)}</td>
                      <td>{game.sport}</td>
                      <td>{game.opponent}{game.note && <span className="muted"> · {game.note}</span>}</td>
                      <td className="muted">{game.place}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="panel">
            <h2>Teams</h2>
            <div className="panel-body team-grid">
              {TEAMS.map((team) => (
                <article key={team.name} className="team">
                  <h3>{team.name}</h3>
                  <p>{team.note}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="panel">
            <h2 className="navy">The Swamp Bowl</h2>
            <div className="panel-body">
              <p>Since 1989 the Flamingos and the Leonida State Gators have met every December. The series is tied 18 to 18. The 2004 game was called in the third quarter for a hurricane, and both schools still list it as a win.</p>
              <p>Tradition: the winning team keeps the Golden Airboat Paddle for a year. The losing team's mascot has to wear the other school's colors at the first game of spring. The Gator looks surprisingly good in pink.</p>
            </div>
          </section>
        </div>

        <aside className="col">
          <section className="panel">
            <h2 className="pink">Meet Deco</h2>
            <div className="panel-body deco-bio">
              <img src={deco} alt="Deco the Flamingo standing on one leg" />
              <p>Deco has stood on one leg outside Deco Hall since 1987. Favorite class: Business Ethics (elective). Wears the VCIU varsity jacket all year, including August. Hobbies: networking, standing very still and being pink on purpose.</p>
            </div>
          </section>
          <section className="panel">
            <h2 className="navy">Sun Coast standings</h2>
            <div className="panel-body flush table-wrap">
              <table className="grid">
                <thead><tr><th>Team</th><th>W</th><th>L</th></tr></thead>
                <tbody>
                  {STANDINGS.map((row) => (
                    <tr key={row.team} className={row.us ? 'selected' : ''}>
                      <td>{row.us ? <b>{row.team}</b> : row.team}</td>
                      <td className="tabular">{row.won}</td>
                      <td className="tabular">{row.lost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <div className="ad cu">
            <b>Swamp Bowl tickets</b>
            <span>Free for students with a PalmNet ID</span>
            <small>Bring sunscreen for quarters 1–3, bug spray for quarter 4.</small>
          </div>
        </aside>
      </div>
    </PublicLayout>
  )
}
