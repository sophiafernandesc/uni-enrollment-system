const ITEMS = [
  'Vice City 88°F, humidity 94%',
  'Hurricane watch: not today',
  'Spring 2027 registration closes Dec 11',
  'Swamp Bowl vs. Leonida State: Sat, Dec 5 at Deco Field',
  'Gator spotted near the Deco Hall pond (again)',
  'Little Havana Language Center: cafecito at 3:05 p.m.',
  'Lot B is full. Lot C is also full. The marina is not parking.',
]

/** "Live from Ocean Beach": the scrolling news band under the main menu. */
export function Ticker() {
  const line = ITEMS.join('  ·  ')
  return (
    <div className="ticker" role="region" aria-label="Campus updates">
      <span className="ticker-label">Live from Ocean Beach</span>
      <div className="ticker-window">
        <div className="ticker-track">
          <span>{line}</span>
          <span aria-hidden="true">{line}</span>
        </div>
      </div>
    </div>
  )
}
