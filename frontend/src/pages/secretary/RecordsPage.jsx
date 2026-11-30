import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { Notice } from '../../components/Notice.jsx'

const TABS = [
  { id: 'courses', label: 'Courses' },
  { id: 'programs', label: 'Programs' },
  { id: 'students', label: 'Students' },
  { id: 'professors', label: 'Professors' },
]

const EMPTY_PERSON = { name: '', username: '', password: '', registrationNumber: '', programId: '', department: '' }

function fetchRecords() {
  return Promise.all([
    api('/secretary/courses'),
    api('/secretary/programs'),
    api('/secretary/people?role=STUDENT'),
    api('/secretary/people?role=PROFESSOR'),
  ])
}

/** UC08–UC11: the catalog of courses and programs, and the people who use the portal. */
export function RecordsPage() {
  const [tab, setTab] = useState('courses')
  const [courses, setCourses] = useState([])
  const [programs, setPrograms] = useState([])
  const [students, setStudents] = useState([])
  const [professors, setProfessors] = useState([])
  const [message, setMessage] = useState(null)
  const [busy, setBusy] = useState(false)
  const [course, setCourse] = useState({ code: '', name: '', credits: 4 })
  const [program, setProgram] = useState({ name: '', credits: 120, courseIds: [] })
  const [person, setPerson] = useState(EMPTY_PERSON)

  function apply([c, p, s, f]) {
    setCourses(c)
    setPrograms(p)
    setStudents(s)
    setProfessors(f)
  }

  const reload = () => fetchRecords().then(apply)

  useEffect(() => {
    fetchRecords()
      .then(apply)
      .catch((error) => setMessage({ kind: 'error', text: error.message }))
  }, [])

  async function submit(event, action, success, reset) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      await action()
      await reload()
      reset()
      setMessage({ kind: 'info', text: success })
    } catch (error) {
      setMessage({ kind: 'error', text: error.message })
    } finally {
      setBusy(false)
    }
  }

  const courseName = (id) => courses.find((c) => c.id === id)?.code ?? '?'
  const programName = (id) => programs.find((p) => p.id === id)?.name ?? '—'
  const role = tab === 'students' ? 'STUDENT' : 'PROFESSOR'

  function toggleCourse(id) {
    setProgram((p) => ({ ...p, courseIds: p.courseIds.includes(id) ? p.courseIds.filter((x) => x !== id) : [...p.courseIds, id] }))
  }

  return (
    <>
      <div className="page-title">
        <h1>Academic records</h1>
        <p>Courses, degree programs, students and professors. Every new person gets a PalmNet login.</p>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => { setTab(t.id); setMessage(null) }}>
            {t.label}
          </button>
        ))}
      </div>

      <Notice message={message} />

      {tab === 'courses' && (
        <div className="split">
          <section className="panel">
            <h2>Course catalog · {courses.length}</h2>
            <div className="panel-body flush table-wrap">
              <table className="grid">
                <thead><tr><th>Code</th><th>Name</th><th>Credits</th></tr></thead>
                <tbody>{courses.map((c) => <tr key={c.id}><td className="code">{c.code}</td><td>{c.name}</td><td className="tabular">{c.credits}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>New course</h2>
            <form className="panel-body form" onSubmit={(e) => submit(e, () => api('/secretary/courses', { method: 'POST', body: course }), `${course.code.toUpperCase()} added to the catalog.`, () => setCourse({ code: '', name: '', credits: 4 }))}>
              <label className="field" htmlFor="course-code">Code<input id="course-code" placeholder="SPA 310" value={course.code} onChange={(e) => setCourse({ ...course, code: e.target.value })} required /></label>
              <label className="field" htmlFor="course-name">Name<input id="course-name" value={course.name} onChange={(e) => setCourse({ ...course, name: e.target.value })} required /></label>
              <label className="field" htmlFor="course-credits">Credits<input id="course-credits" type="number" min="1" max="12" value={course.credits} onChange={(e) => setCourse({ ...course, credits: Number(e.target.value) })} required /></label>
              <div className="actions"><button className="btn teal" type="submit" disabled={busy}>Add course</button></div>
            </form>
          </section>
        </div>
      )}

      {tab === 'programs' && (
        <div className="split wide-side">
          <section className="panel">
            <h2>Degree programs · {programs.length}</h2>
            <div className="panel-body flush table-wrap">
              <table className="grid">
                <thead><tr><th>Program</th><th>Credits</th><th>Courses</th></tr></thead>
                <tbody>{programs.map((p) => <tr key={p.id}><td>{p.name}</td><td className="tabular">{p.credits}</td><td className="muted">{p.courseIds.map(courseName).join(', ')}</td></tr>)}</tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>New program</h2>
            <form className="panel-body form" onSubmit={(e) => submit(e, () => api('/secretary/programs', { method: 'POST', body: program }), `${program.name} created.`, () => setProgram({ name: '', credits: 120, courseIds: [] }))}>
              <label className="field" htmlFor="program-name">Name<input id="program-name" placeholder="B.A. Communication" value={program.name} onChange={(e) => setProgram({ ...program, name: e.target.value })} required /></label>
              <label className="field" htmlFor="program-credits">Credits<input id="program-credits" type="number" min="1" value={program.credits} onChange={(e) => setProgram({ ...program, credits: Number(e.target.value) })} required /></label>
              <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend>Courses</legend>
                <div className="checks">
                  {courses.map((c) => (
                    <label key={c.id} htmlFor={`program-course-${c.id}`}>
                      <input id={`program-course-${c.id}`} type="checkbox" checked={program.courseIds.includes(c.id)} onChange={() => toggleCourse(c.id)} />
                      {c.code} {c.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="actions"><button className="btn teal" type="submit" disabled={busy}>Create program</button></div>
            </form>
          </section>
        </div>
      )}

      {(tab === 'students' || tab === 'professors') && (
        <div className="split wide-side">
          <section className="panel">
            <h2>{tab === 'students' ? `Students · ${students.length}` : `Professors · ${professors.length}`}</h2>
            <div className="panel-body flush table-wrap">
              <table className="grid">
                <thead>
                  <tr><th>Name</th><th>Username</th>{tab === 'students' ? <><th>ID</th><th>Program</th></> : <th>Department</th>}</tr>
                </thead>
                <tbody>
                  {(tab === 'students' ? students : professors).map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td className="muted">{p.username}</td>
                      {tab === 'students' ? <><td className="tabular">{p.registrationNumber}</td><td>{programName(p.programId)}</td></> : <td>{p.department}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>{tab === 'students' ? 'New student' : 'New professor'}</h2>
            <form className="panel-body form" onSubmit={(e) => submit(e, () => api('/secretary/people', { method: 'POST', body: { ...person, role } }), `${person.name} can now sign in as ${person.username.trim().toLowerCase()}.`, () => setPerson(EMPTY_PERSON))}>
              <label className="field" htmlFor="person-name">Full name<input id="person-name" value={person.name} onChange={(e) => setPerson({ ...person, name: e.target.value })} required /></label>
              <label className="field" htmlFor="person-username">Username<input id="person-username" placeholder="first.last" value={person.username} onChange={(e) => setPerson({ ...person, username: e.target.value })} required /></label>
              <label className="field" htmlFor="person-password">Initial password<input id="person-password" type="password" autoComplete="new-password" minLength={8} value={person.password} onChange={(e) => setPerson({ ...person, password: e.target.value })} required /></label>
              {tab === 'students' ? (
                <>
                  <label className="field" htmlFor="person-number">Student ID<input id="person-number" placeholder="VC-26-0001" value={person.registrationNumber} onChange={(e) => setPerson({ ...person, registrationNumber: e.target.value })} required /></label>
                  <label className="field" htmlFor="person-program">
                    Program
                    <select id="person-program" value={person.programId} onChange={(e) => setPerson({ ...person, programId: e.target.value })} required>
                      <option value="">Choose a program</option>
                      {programs.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </label>
                </>
              ) : (
                <label className="field" htmlFor="person-department">Department<input id="person-department" placeholder="School of Business" value={person.department} onChange={(e) => setPerson({ ...person, department: e.target.value })} required /></label>
              )}
              <div className="actions"><button className="btn teal" type="submit" disabled={busy}>{tab === 'students' ? 'Add student' : 'Add professor'}</button></div>
            </form>
          </section>
        </div>
      )}
    </>
  )
}
