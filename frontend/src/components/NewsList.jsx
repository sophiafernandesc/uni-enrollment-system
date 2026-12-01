import { Link } from 'react-router'
import { dayParts } from '../utils/format.js'

export function NewsList({ items }) {
  return (
    <div className="news">
      {items.map((item) => {
        const { month, day } = dayParts(item.date)
        return (
          <article key={item.slug}>
            <div className="date">{month}<b>{day}</b></div>
            <div>
              <span className="news-category">{item.category}</span>
              <h3><Link to={`/news/${item.slug}`}>{item.title}</Link></h3>
              <p>{item.summary}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
