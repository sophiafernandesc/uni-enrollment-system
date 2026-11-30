/** Inline message under an action. `kind`: 'info' | 'warn' | 'error'. */
export function Notice({ message }) {
  if (!message) return null
  const className = message.kind === 'info' ? 'notice' : `notice ${message.kind}`
  return <div className={className} role={message.kind === 'error' ? 'alert' : 'status'}>{message.text}</div>
}
