
import { Outlet } from 'react-router-dom'
import { Footer } from '../Footer/Footer.jsx'
import { Navbar } from '../Navbar/Navbar.jsx'
import './MainLayout.css'

export function MainLayout() {
  return (
    <div className="public-layout">
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  )
}
