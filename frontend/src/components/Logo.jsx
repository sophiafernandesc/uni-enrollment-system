import { Link } from 'react-router'
import { Crest } from './Crest.jsx'

export function Logo({ to = '/' }) {
  return (
    <Link className="logo" to={to}>
      <Crest aria-hidden="true" title="" />
      <b>VCIU</b>
      <span>Vice City<br />International University</span>
    </Link>
  )
}
