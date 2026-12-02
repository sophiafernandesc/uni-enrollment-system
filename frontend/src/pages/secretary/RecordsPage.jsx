import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { Notice } from '../../components/Notice.jsx'

const TABS = [
  { id: 'courses', label: 'Courses' },
  { id: 'programs', label: 'Programs' },
  { id: 'students', label: 'Students' },
  { id: 'professors', label: 'Professors' },
]

const EMPTY_COURSE = { code: '', name: '', credits: 4 }
const EMPTY_PROGRAM = { name: '', credits: 120, courseIds: [] }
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
  const [course, setCourse] = useState(EMPTY_COURSE)
  const [program, setProgram] = useState(EMPTY_PROGRAM)
  const [person, setPerson] = useState(EMPTY_PERSON)
  /** Id of the record loaded into the form, or null when the form adds a new one. */
  const [editingId, setEditingId] = useState(null)
  /** Id of the record waiting for "Confirm removal". */
  const [pendingRemoval, setPendingRemoval] = useState(null)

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
    event?.preventDefault()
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

  function clearForms() {
    setEditingId(null)
    setPendingRemoval(null)
    setCourse(EMPTY_COURSE)
    setProgram(EMPTY_PROGRAM)
    setPerson(EMPTY_PERSON)
  }

  /** Loads a record into the side form and moves the focus there. */
  function edit(record, load, firstFieldId) {
    setEditingId(record.id)
    setPendingRemoval(null)
    setMessage(null)
    load(record)
    document.getElementById(firstFieldId)?.focus()
  }

  /** First click asks for confirmation; the server refuses records that are still in use. */
  function remove(record, label, path) {
    if (pendingRemoval !== record.id) {
      setPendingRemoval(record.id)
      setMessage(null)
      return
    }
    submit(null, () => api(`${path}/${record.id}`, { method: 'DELETE' }), `${label} removed.`, () => {
      if (editingId === record.id) clearForms()
    }).finally(() => setPendingRemoval(null))
  }

  function rowActions(record, label, load, firstFieldId, path) {
    const confirming = pendingRemoval === record.id
    return (
      <td className="row-action">
        <div className="actions">
          {!confirming && <button className="btn plain sm" type="button" aria-label={`Edit ${label}`} onClick={() => edit(record, load, firstFieldId)}>Edit</button>}
          <button className={`btn sm ${confirming ? '' : 'plain'}`} type="button" aria-label={confirming ? `Confirm removal of ${label}` : `Remove ${label}`} disabled={busy} onClick={() => remove(record, label, path)}>
            {confirming ? 'Confirm removal' : 'Remove'}
          </button>
          {confirming && <button className="link-btn" type="button" onClick={() => setPendingRemoval(null)}>Keep</button>}
        </div>
      </td>
    )
  }

  function formActions(addLabel) {
    return (
      <div className="actions">
        <button className="btn teal" type="submit" disabled={busy}>{editingId ? 'Save changes' : addLabel}</button>
        {editingId && <button className="btn plain" type="button" disabled={busy} onClick={clearForms}>Cancel</button>}
      </div>
    )
  }

  const editedCourse = courses.find((c) => c.id === editingId)
  const editedProgram = programs.find((p) => p.id === editingId)
  const editedPerson = [...students, ...professors].find((p) => p.id === editingId)

  function saveCourse(event) {
    const code = course.code.trim().toUpperCase()
    submit(event,
      () => editingId
        ? api(`/secretary/courses/${editingId}`, { method: 'PUT', body: course })
        : api('/secretary/courses', { method: 'POST', body: course }),
      editingId ? `${code} updated.` : `${code} added to the catalog.`,
      () => { setCourse(EMPTY_COURSE); setEditingId(null) })
  }

  function saveProgram(event) {
    submit(event,
      () => editingId
        ? api(`/secretary/programs/${editingId}`, { method: 'PUT', body: program })
        : api('/secretary/programs', { method: 'POST', body: program }),
      editingId ? `${program.name} updated.` : `${program.name} created.`,
      () => { setProgram(EMPTY_PROGRAM); setEditingId(null) })
  }

  function savePerson(event) {
    const username = person.username.trim().toLowerCase()
    const changes = { ...person, password: person.password || null }
    submit(event,
      () => editingId
        ? api(`/secretary/people/${editingId}`, { method: 'PUT', body: changes })
        : api('/secretary/people', { method: 'POST', body: { ...person, role } }),
      editingId ? `${person.name} updated. They sign in as ${username}.` : `${person.name} can now sign in as ${username}.`,
      () => { setPerson(EMPTY_PERSON); setEditingId(null) })
  }

  function toggleCourse(id) {
    setProgram((p) => ({ ...p, courseIds: p.courseIds.includes(id) ? p.courseIds.filter((x) => x !== id) : [...p.courseIds, id] }))
  }

  return (
    <>
      <div className="page-title">
        <h1>Academic records</h1>
        <p>Courses, degree programs, students and professors. Every new person gets a PalmNet login. Use Edit or Remove on a row to change it.</p>
      </div>

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => { setTab(t.id); setMessage(null); clearForms() }}>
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
                <thead><tr><th>Code</th><th>Name</th><th>Credits</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id} className={c.id === editingId ? 'selected' : undefined}>
                      <td className="code">{c.code}</td>
                      <td>{c.name}</td>
                      <td className="tabular">{c.credits}</td>
                      {rowActions(c, c.code, (r) => setCourse({ code: r.code, name: r.name, credits: r.credits }), 'course-code', '/secretary/courses')}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>{editedCourse ? `Edit course · ${editedCourse.code}` : 'New course'}</h2>
            <form className="panel-body form" onSubmit={saveCourse}>
              <label className="field" htmlFor="course-code">Code<input id="course-code" placeholder="SPA 310" value={course.code} onChange={(e) => setCourse({ ...course, code: e.target.value })} required /></label>
              <label className="field" htmlFor="course-name">Name<input id="course-name" value={course.name} onChange={(e) => setCourse({ ...course, name: e.target.value })} required /></label>
              <label className="field" htmlFor="course-credits">Credits<input id="course-credits" type="number" min="1" max="12" value={course.credits} onChange={(e) => setCourse({ ...course, credits: Number(e.target.value) })} required /></label>
              {formActions('Add course')}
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
                <thead><tr><th>Program</th><th>Credits</th><th>Courses</th><th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>
                  {programs.map((p) => (
                    <tr key={p.id} className={p.id === editingId ? 'selected' : undefined}>
                      <td>{p.name}</td>
                      <td className="tabular">{p.credits}</td>
                      <td className="muted">{p.courseIds.map(courseName).join(', ')}</td>
                      {rowActions(p, p.name, (r) => setProgram({ name: r.name, credits: r.credits, courseIds: [...r.courseIds] }), 'program-name', '/secretary/programs')}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>{editedProgram ? `Edit program · ${editedProgram.name}` : 'New program'}</h2>
            <form className="panel-body form" onSubmit={saveProgram}>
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
              {formActions('Create program')}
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
                  <tr><th>Name</th><th>Username</th>{tab === 'students' ? <><th>ID</th><th>Program</th></> : <th>Department</th>}<th><span className="sr-only">Actions</span></th></tr>
                </thead>
                <tbody>
                  {(tab === 'students' ? students : professors).map((p) => (
                    <tr key={p.id} className={p.id === editingId ? 'selected' : undefined}>
                      <td>{p.name}</td>
                      <td className="muted">{p.username}</td>
                      {tab === 'students' ? <><td className="tabular nowrap">{p.registrationNumber}</td><td>{programName(p.programId)}</td></> : <td>{p.department}</td>}
                      {rowActions(p, p.name, (r) => setPerson({ ...EMPTY_PERSON, name: r.name, username: r.username, registrationNumber: r.registrationNumber ?? '', programId: r.programId ?? '', department: r.department ?? '' }), 'person-name', '/secretary/people')}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="panel">
            <h2>{editedPerson ? `Edit ${tab === 'students' ? 'student' : 'professor'} · ${editedPerson.name}` : tab === 'students' ? 'New student' : 'New professor'}</h2>
            <form className="panel-body form" onSubmit={savePerson}>
              <label className="field" htmlFor="person-name">Full name<input id="person-name" value={person.name} onChange={(e) => setPerson({ ...person, name: e.target.value })} required /></label>
              <label className="field" htmlFor="person-username">Username<input id="person-username" placeholder="first.last" value={person.username} onChange={(e) => setPerson({ ...person, username: e.target.value })} required /></label>
              <label className="field" htmlFor="person-password">
                {editingId ? 'New password (optional)' : 'Initial password'}
                <input id="person-password" type="password" autoComplete="new-password" minLength={8} placeholder={editingId ? 'Leave blank to keep the current one' : undefined} value={person.password} onChange={(e) => setPerson({ ...person, password: e.target.value })} required={!editingId} />
              </label>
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
              {formActions(tab === 'students' ? 'Add student' : 'Add professor')}
            </form>
          </section>
        </div>
      )}
    </>
  )
}
