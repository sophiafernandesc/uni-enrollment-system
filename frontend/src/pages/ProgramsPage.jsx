import { Link } from 'react-router'
import { PageHeader } from '../components/PageHeader.jsx'
import { PublicLayout } from '../components/PublicLayout.jsx'
import { SCHOOLS } from '../content/programs.js'

export function ProgramsPage() {
  const total = SCHOOLS.reduce((sum, school) => sum + school.programs.length, 0)
  return (
    <PublicLayout>
      <PageHeader title="Programs" kicker={`${total} bachelor's degrees · 5 schools`} crumbs={[{ label: 'Programs' }]}>
        Study where the Caribbean begins. Every program includes at least one class outdoors, whether you like it or not.
      </PageHeader>
      <div className="wrap stack">
        {SCHOOLS.map((school, i) => (
          <section key={school.name} className="panel">
            <h2 className={['', 'coral', 'navy', 'pink', ''][i % 5]}>{school.name}</h2>
            <div className="panel-body">
              <p className="muted">Campus: {school.campus}</p>
              <div className="program-grid">
                {school.programs.map((program) => (
                  <article key={program.name} className="program">
                    <h3>{program.name}</h3>
                    <p className="program-credits tabular">{program.credits} credits</p>
                    <p>{program.text}</p>
                    <p className="program-outcome"><b>Career outlook:</b> {program.outcome}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
        <div className="notice">
          <b>Already a student?</b> Course registration for Spring 2027 happens on <Link to="/login">PalmNet</Link> until December 11.
        </div>
      </div>
    </PublicLayout>
  )
}
