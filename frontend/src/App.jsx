import { Navigate, Route, Routes } from 'react-router'
import { RequireRole } from './auth/RequireRole.jsx'
import { HOME_BY_ROLE, useAuth } from './auth/useAuth.js'
import { PortalLayout } from './components/PortalLayout.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { LoginPage } from './pages/LoginPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { ProfessorPage } from './pages/professor/ProfessorPage.jsx'
import { RecordsPage } from './pages/secretary/RecordsPage.jsx'
import { SemesterPage } from './pages/secretary/SemesterPage.jsx'
import { RegistrationPage } from './pages/student/RegistrationPage.jsx'

function portal(role, page) {
  return (
    <RequireRole role={role}>
      <PortalLayout>{page}</PortalLayout>
    </RequireRole>
  )
}

export default function App() {
  const { session } = useAuth()
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={session ? <Navigate to={HOME_BY_ROLE[session.role]} replace /> : <LoginPage />} />
      <Route path="/student" element={portal('STUDENT', <RegistrationPage />)} />
      <Route path="/professor" element={portal('PROFESSOR', <ProfessorPage />)} />
      <Route path="/secretary" element={portal('SECRETARY', <SemesterPage />)} />
      <Route path="/secretary/records" element={portal('SECRETARY', <RecordsPage />)} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
