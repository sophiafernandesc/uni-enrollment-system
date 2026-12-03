import { Navigate, Route, Routes } from 'react-router'
import { RequireRole } from './auth/RequireRole.jsx'
import { HOME_BY_ROLE, useAuth } from './auth/useAuth.js'
import { PortalLayout } from './components/PortalLayout.jsx'
import { ScrollToTop } from './components/ScrollToTop.jsx'
import { AthleticsPage } from './pages/AthleticsPage.jsx'
import { CalendarPage } from './pages/CalendarPage.jsx'
import { CampusesPage } from './pages/CampusesPage.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { LoginPage } from './pages/LoginPage.jsx'
import { NewsArticlePage } from './pages/NewsArticlePage.jsx'
import { NewsPage } from './pages/NewsPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import { ProfessorPage } from './pages/professor/ProfessorPage.jsx'
import { ProgramsPage } from './pages/ProgramsPage.jsx'
import { RecordsPage } from './pages/secretary/RecordsPage.jsx'
import { SemesterPage } from './pages/secretary/SemesterPage.jsx'
import { HistoryPage } from './pages/student/HistoryPage.jsx'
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
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/campuses" element={<CampusesPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:slug" element={<NewsArticlePage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/athletics" element={<AthleticsPage />} />
        <Route path="/login" element={session ? <Navigate to={HOME_BY_ROLE[session.role]} replace /> : <LoginPage />} />
        <Route path="/student" element={portal('STUDENT', <RegistrationPage />)} />
        <Route path="/student/history" element={portal('STUDENT', <HistoryPage />)} />
        <Route path="/professor" element={portal('PROFESSOR', <ProfessorPage />)} />
        <Route path="/secretary" element={portal('SECRETARY', <SemesterPage />)} />
        <Route path="/secretary/records" element={portal('SECRETARY', <RecordsPage />)} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
