import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { LogIn, Heart, Menu, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '../config/site'
import { useFavorites } from '../context/FavoritesContext'

const NAV_LINKS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/inventario', label: 'Inventario', end: false },
  { to: '/financiamiento', label: 'Financiamiento', end: false },
  { to: '/nosotros', label: 'Nosotros', end: false },
  { to: '/contacto', label: 'Contacto', end: false },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count } = useFavorites()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
    {location.pathname !== '/' && <div aria-hidden="true" className="h-[102px] shrink-0" />}
    <header className={`fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300 ${scrolled ? 'py-3.5' : 'py-5'}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-2 liquid-glass-nav rounded-full py-2.5 pl-5 pr-3 sm:px-6 lg:px-7">
        {/* Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="group flex shrink-0 flex-col items-center text-center leading-none focus:outline-none"
          aria-label={SITE_CONFIG.fullBrand}
        >
          <span className="text-[26px] sm:text-[28px] font-bold tracking-[-0.04em] text-white transition-opacity group-hover:opacity-85">
            {SITE_CONFIG.brandName}
          </span>
          <span className="mt-0.5 text-[9px] font-medium tracking-[0.34em] text-white/75 uppercase">
            {SITE_CONFIG.brandSubtitle}
          </span>
        </Link>

        {/* Desktop Navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-[13.5px] font-normal transition-all duration-200 ${
                    isActive
                      ? 'liquid-glass-pill text-white font-medium'
                      : 'text-white/75 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <>
              <Link
                to="/favoritos"
                aria-label="Favoritos"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EF3038] px-1 text-[10px] font-semibold text-white">
                    {count}
                  </span>
                )}
              </Link>
              <Link
                to="/login"
                aria-label="Iniciar sesión"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <UserRound className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mx-4 sm:mx-8 mt-3 rounded-3xl liquid-glass-nav px-5 pb-6 pt-4 max-h-[calc(100dvh-130px)] overflow-y-auto animate-fade-in">
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-[15px] transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white font-medium'
                      : 'text-white/75 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/favoritos"
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-4 py-3 text-[15px] transition-colors ${
                  isActive
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-white/75 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span>Favoritos</span>
              {count > 0 && (
                <span className="rounded-full bg-[#EF3038] px-2 py-0.5 text-xs font-semibold text-white">
                  {count}
                </span>
              )}
            </NavLink>
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <Link
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-[#080808]"
            >
              <span>Login</span>
              <LogIn className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
    </>
  )
}
