import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * BrowserRouter keeps the scroll position between pages, so a news article would open halfway down.
 * Start each new page at the top; "Back" (POP) keeps the browser's own position, and #anchors are left alone.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP' && !hash) window.scrollTo(0, 0)
  }, [pathname, hash, navigationType])

  return null
}
