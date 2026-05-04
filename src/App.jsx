import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import Layout from './components/Layout'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import HabitTracker from './pages/HabitTracker'
import WeeklyPlan from './pages/WeeklyPlan'
import Goals from './pages/Goals'
import CoachingNotes from './pages/CoachingNotes'
import VisionBoard from './pages/VisionBoard'

function AppRoutes() {
  const { profile } = useApp()

  if (!profile.onboardingDone) {
    return (
      <Routes>
        <Route path="*" element={<Onboarding />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="habits"    element={<HabitTracker />} />
        <Route path="weekly"    element={<WeeklyPlan />} />
        <Route path="goals"     element={<Goals />} />
        <Route path="notes"     element={<CoachingNotes />} />
        <Route path="vision"    element={<VisionBoard />} />
        <Route path="*"         element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
