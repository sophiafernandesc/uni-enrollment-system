import deco from '../assets/deco-flamingo.svg'

/** Deco the Flamingo keeps empty screens company. Never used for errors. */
export function EmptyState({ title, children }) {
  return (
    <div className="empty">
      <img src={deco} alt="" />
      <div>
        <b>{title}</b>
        <p className="muted">{children}</p>
      </div>
    </div>
  )
}
