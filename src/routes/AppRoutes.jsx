import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../shared/components/layout/MainLayout/MainLayout.jsx'
import { HomePage } from '../features/home/screens/HomePage.jsx'
import { LoginPage } from '../features/auth/screens/LoginPage.jsx'
import { LogoutPage } from '../features/auth/screens/LogoutPage.jsx'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<LogoutPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
