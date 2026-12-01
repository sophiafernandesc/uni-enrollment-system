/** Every Web 2.0 portal had a weather box. Ours never changes much. */
export function WeatherWidget() {
  return (
    <section className="panel weather">
      <h2 className="navy">Vice City Weather</h2>
      <div className="panel-body">
        <div className="weather-now">
          <span className="weather-sun" aria-hidden="true" />
          <div>
            <b className="tabular">88°F</b>
            <span>Sunny, then sunny</span>
          </div>
        </div>
        <dl className="weather-facts">
          <div><dt>Humidity</dt><dd>94%</dd></div>
          <div><dt>UV index</dt><dd>Yes</dd></div>
          <div><dt>Sunset</dt><dd>5:34 p.m.</dd></div>
          <div><dt>Hurricane Center</dt><dd>All clear (for now)</dd></div>
        </dl>
      </div>
    </section>
  )
}
