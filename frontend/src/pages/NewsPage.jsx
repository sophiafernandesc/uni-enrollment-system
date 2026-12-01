import { Ads } from '../components/Ads.jsx'
import { NewsList } from '../components/NewsList.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { WeatherWidget } from '../components/WeatherWidget.jsx'
import { NEWS } from '../content/news.js'

export function NewsPage() {
  const items = [...NEWS].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <PublicLayout>
      <PageHeader title="Campus News" kicker="The Ocean Beach Bulletin" crumbs={[{ label: 'News' }]}>
        Registration deadlines, rankings of questionable rigor and the latest on Professor Chomps.
      </PageHeader>
      <div className="wrap home-body">
        <section className="panel">
          <h2>All stories · {items.length}</h2>
          <div className="panel-body"><NewsList items={items} /></div>
        </section>
        <aside className="col">
          <WeatherWidget />
          <Ads />
        </aside>
      </div>
    </PublicLayout>
  )
}
