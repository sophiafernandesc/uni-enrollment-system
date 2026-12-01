import { CampusCard } from '../components/CampusCard.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { WeatherWidget } from '../components/WeatherWidget.jsx'
import { CAMPUSES } from '../content/campuses.js'

export function CampusesPage() {
  return (
    <PublicLayout>
      <PageHeader title="Campuses across Leonida" kicker="From Ocean Beach to the Keys" crumbs={[{ label: 'Campuses' }]}>
        Six locations, one state, zero days of snow since 1987.
      </PageHeader>
      <div className="wrap home-body">
        <div className="campus-grid">
          {CAMPUSES.map((c) => <CampusCard key={c.slug} campus={c} />)}
        </div>
        <aside className="col">
          <WeatherWidget />
          <section className="panel">
            <h2 className="coral">Getting around</h2>
            <div className="panel-body">
              <p><b>Campus shuttle</b> · Ocean Beach to Little Havana every 20 minutes, give or take an hour.</p>
              <p><b>To the Keys</b> · Two hours on the Overseas Highway, three if anyone stops for key lime pie.</p>
              <p><b>To Grassrivers</b> · By van, then by airboat. Keep hands inside the boat.</p>
            </div>
          </section>
        </aside>
      </div>
    </PublicLayout>
  )
}
