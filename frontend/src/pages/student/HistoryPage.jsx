import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { EmptyState } from '../../components/EmptyState.jsx'
import { Notice } from '../../components/Notice.jsx'
import { ENROLLMENT_STATUS, formatDate } from '../../utils/format.js'

/** What became of each choice. An alternate that is still waiting has its own label. */
function statusOf(course) {
  if (course.status === 'ACTIVE' && course.type === 'ALTERNATE') return { kind: 'alt', label: 'Alternate' }
  return ENROLLMENT_STATUS[course.status]
}

function choiceOf(course) {
  if (course.promoted) return 'Alternate → first choice'
  return course.type === 'PRIMARY' ? 'First choice' : `Alternate ${course.priority}`
}

/** Histórico do aluno: every semester the student registered for, newest first. */
export function HistoryPage() {
  const [history, setHistory] = useState(null)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    api('/student/history')
      .then(setHistory)
      .catch((error) => {
        setHistory([])
        setMessage({ kind: 'error', text: error.message })
      })
  }, [])

  if (!history) return <p className="muted">Loading your history…</p>

  return (
    <>
      <div className="page-title">
        <h1>Academic history</h1>
        <p>Every semester you registered for, with what happened to each course you chose.</p>
      </div>

      <Notice message={message} />

      {history.length === 0 && !message && (
        <section className="panel">
          <div className="panel-body">
            <EmptyState title="No registrations yet">Your semesters will appear here after your first registration. Deco is waiting.</EmptyState>
          </div>
        </section>
      )}

      {history.map((semester) => (
        <section key={semester.semesterId} className="panel">
          <h2 className={semester.registrationClosed ? 'navy' : undefined}>
            {semester.semesterName}
            <span className={`pill ${semester.registrationClosed ? 'off' : 'open'} history-state`}>
              {semester.registrationClosed ? 'Registration closed' : 'Registration open'}
            </span>
          </h2>
          <div className="panel-body flush table-wrap">
            <table className="grid">
              <thead><tr><th>Course</th><th>Credits</th><th>Professor</th><th>Choice</th><th>Status</th></tr></thead>
              <tbody>
                {semester.courses.map((course, i) => {
                  const status = statusOf(course)
                  return (
                    <tr key={`${course.offeringId}-${i}`}>
                      <td><span className="code">{course.courseCode}</span> {course.courseName}</td>
                      <td className="tabular">{course.credits}</td>
                      <td>{course.professorName}<span className="muted"> · {course.schedule}</span></td>
                      <td>{choiceOf(course)}</td>
                      <td><span className={`pill ${status.kind}`}>{status.label}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div className="panel-body history-foot">
            <span>Confirmed {formatDate(semester.confirmedAt)}</span>
            <b>{semester.credits} credits{semester.registrationClosed ? '' : ' so far'}</b>
          </div>
        </section>
      ))}
    </>
  )
}
