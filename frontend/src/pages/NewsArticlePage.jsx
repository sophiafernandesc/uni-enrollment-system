import { Link, useParams } from 'react-router'
import { NewsList } from '../components/NewsList.jsx'
import { PageHeader } from '../components/PageHeader.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { findNews, latestNews } from '../content/news.js'
import { formatDay } from '../utils/format.js'
import { NotFoundPage } from './NotFoundPage.jsx'

export function NewsArticlePage() {
  const { slug } = useParams()
  const article = findNews(slug)
  if (!article) return <NotFoundPage />
  const more = latestNews(5).filter((item) => item.slug !== slug).slice(0, 4)

  return (
    <PublicLayout>
      <PageHeader title={article.title} kicker={`${article.category} · ${formatDay(article.date)}`} crumbs={[{ label: 'News', to: '/news' }, { label: article.category }]} />
      <div className="wrap home-body">
        <article className="panel">
          <div className="panel-body article">
            <p className="article-lede">{article.summary}</p>
            {article.body.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
            <p className="muted">Office of University Communications · Deco Hall</p>
            <div className="actions"><Link className="btn plain" to="/news">‹ Back to all news</Link></div>
          </div>
        </article>
        <aside className="col">
          <section className="panel">
            <h2 className="navy">More stories</h2>
            <div className="panel-body"><NewsList items={more} /></div>
          </section>
        </aside>
      </div>
    </PublicLayout>
  )
}
