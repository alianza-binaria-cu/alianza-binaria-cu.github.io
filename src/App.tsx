import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { LanguageProvider } from './i18n'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AppDetail from './pages/AppDetail'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 })
    return () => lenis.destroy()
  }, [])

  return (
    <LanguageProvider>
      <HashRouter>
        <ScrollTop />
        <div className="relative min-h-screen bg-ink text-white">
          <div className="grain" />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/app/:id" element={<AppDetail />} />
          </Routes>
          <Footer />
        </div>
      </HashRouter>
    </LanguageProvider>
  )
}
