import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Lenis from 'lenis'
import { FavoritesProvider } from './context/FavoritesContext'
import { ScrollToTop } from './components/ScrollToTop'
import { HomePage } from './pages/HomePage'
import { InventoryPage } from './pages/InventoryPage'
import { VehicleDetailPage } from './pages/VehicleDetailPage'
import { FinancingPage } from './pages/FinancingPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { LoginPage } from './pages/LoginPage'
import { InformationPage } from './pages/InformationPage'

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <FavoritesProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/inventario" element={<InventoryPage />} />
          <Route path="/vehiculo/:slug" element={<VehicleDetailPage />} />
          <Route path="/financiamiento" element={<FinancingPage />} />
          <Route path="/nosotros" element={<AboutPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/privacidad" element={<InformationPage kind="privacidad" />} />
          <Route path="/terminos" element={<InformationPage kind="terminos" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </FavoritesProvider>
  )
}

export default App
