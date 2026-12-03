import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { EmptyState } from '../../components/EmptyState.jsx'
import { Notice } from '../../components/Notice.jsx'
import { SeatMeter } from '../../components/SeatMeter.jsx'

/** UC06: the professor's courses and who is enrolled in each one. */
export function ProfessorPage() {
  const [offerings, setOfferings] = useState(null)
  const [selected, setSelected] = useState(null)
  const [students, setStudents] = useState([])
  const [message, setMessage] = useState(null)

  useEffect(() => {
    api('/professor/offerings')
      .then(setOfferings)
      .catch((error) => {
        setOfferings([])
        setMessage({ kind: 'error', text: error.message })
      })
  }, [])

  async function open(offering) {
    setSelected(offering)
    setStudents([])
    setMessage(null)
    try {
      setStudents(await api(`/professor/offerings/${offering.id}/students`))
    } catch (error) {
      setMessage({ kind: 'error', text: error.message })
    }
  }

  if (!offerings) return <p className="muted">Loading your courses…</p>

  return (
    <>
      <div className="page-title">
        <h1>My courses</h1>
        <p>Courses you teach this semester and the students enrolled in each one. Alternates appear only if they replace a cancelled course.</p>
      </div>
      <Notice message={message} />
      <div className="split wide-side">
        <section className="panel">
          <h2>Courses you teach</h2>
          <div className="panel-body flush">
            {offerings.length === 0 && <EmptyState title="No courses assigned">The Registrar's Office has not assigned you a course yet.</EmptyState>}
            {offerings.map((offering) => (
              <div key={offering.id} className={`crow ${selected?.id === offering.id ? 'sel' : ''}`}>
                <div className="t">
                  <b><span className="code">{offering.courseCode}</span> {offering.courseName}</b>
                  <span>{offering.credits} credits · {offering.schedule}</span>
                </div>
                <SeatMeter offering={offering} />
                <div className="acts">
                  <button className="btn teal sm" type="button" onClick={() => open(offering)}>View students</button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2 className="navy">{selected ? `${selected.courseCode} · ${students.length} students` : 'Class list'}</h2>
          <div className="panel-body flush">
            {!selected && <EmptyState title="Choose a course">Select “View students” to see who is enrolled.</EmptyState>}
            {selected && students.length === 0 && <EmptyState title="No students yet">Nobody has chosen {selected.courseCode} as a first choice. Deco is waiting.</EmptyState>}
            {students.length > 0 && (
              <div className="table-wrap">
                <table className="grid">
                  <thead><tr><th>#</th><th>Student</th><th>ID</th><th>Username</th></tr></thead>
                  <tbody>
                    {students.map((student, i) => (
                      <tr key={student.id}>
                        <td className="tabular muted">{i + 1}</td>
                        <td>{student.name}</td>
                        <td className="tabular">{student.registrationNumber}</td>
                        <td className="muted">{student.username}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
