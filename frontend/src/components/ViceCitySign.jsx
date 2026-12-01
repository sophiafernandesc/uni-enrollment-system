/** Neon "Vice City" lettering, like the signs on Ocean Drive. Original artwork in CSS (see .neon-sign). */
export function ViceCitySign({ subtitle = 'Leonida · USA' }) {
  return (
    <p className="neon-sign">
      <span className="neon-script">Vice City</span>
      {subtitle && <span className="neon-sub">{subtitle}</span>}
    </p>
  )
}
