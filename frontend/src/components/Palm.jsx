/** Palm tree silhouette in the text color. Works inside HTML or nested in another SVG (pass x, y, width, height). */
export function Palm(props) {
  return (
    <svg viewBox="0 0 120 220" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M62 220 C 60 170, 52 120, 66 64" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <path d="M66 64 C 40 44, 16 48, 2 70 C 24 58, 44 60, 66 70 Z" />
      <path d="M66 64 C 50 30, 24 20, 6 26 C 30 32, 48 46, 64 68 Z" />
      <path d="M66 64 C 74 30, 96 16, 118 20 C 96 30, 82 46, 68 68 Z" />
      <path d="M66 64 C 92 50, 112 60, 120 86 C 104 70, 86 66, 68 70 Z" />
      <path d="M66 64 C 60 40, 66 16, 80 4 C 74 24, 72 44, 70 66 Z" />
    </svg>
  )
}
