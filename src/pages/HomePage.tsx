import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { Combobox } from '../components/Combobox'
import { Navbar } from '../components/Navbar'
import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { Footer } from '../components/Footer'
import { VehicleCard } from '../components/VehicleCard'
import { BRANDS, getFeaturedVehicles, VEHICLES } from '../data/vehicles'
import { buildWhatsAppUrl } from '../config/site'
import { usePageTitle } from '../hooks/usePageTitle'
import type { VehicleType } from '../types/vehicle'

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Selección y verificación',
    description:
      'Evaluamos historial limpio, kilometraje real y condición mecánica antes de importar cada unidad.',
  },
  {
    step: '02',
    title: 'Logística y aduanas',
    description:
      'Gestionamos transporte marítimo, seguro de tránsito y desaduanización sin trámites ocultos.',
  },
  {
    step: '03',
    title: 'Inspección y detallado',
    description:
      'Cada vehículo pasa por diagnóstico multipunto y preparación estética de sala de exhibición.',
  },
  {
    step: '04',
    title: 'Entrega y financiamiento',
    description:
      'Aprobación bancaria ágil, documentación al día y entrega inmediata con acompañamiento.',
  },
]

const VEHICLE_TYPES: VehicleType[] = ['SUV', 'Sedán', 'Pickup', 'Hatchback']

const PRICE_OPTIONS = [
  { label: 'Hasta $15,000',  value: '0-15000'    },
  { label: 'Hasta $20,000',  value: '0-20000'    },
  { label: 'Hasta $25,000',  value: '0-25000'    },
  { label: 'Hasta $30,000',  value: '0-30000'    },
  { label: 'Hasta $35,000',  value: '0-35000'    },
  { label: 'Hasta $40,000',  value: '0-40000'    },
  { label: 'Hasta $45,000',  value: '0-45000'    },
  { label: 'Hasta $50,000',  value: '0-50000'    },
  { label: 'Hasta $60,000',  value: '0-60000'    },
  { label: 'Hasta $70,000',  value: '0-70000'    },
  { label: 'Hasta $80,000',  value: '0-80000'    },
  { label: 'Hasta $100,000', value: '0-100000'   },
  { label: 'Hasta $120,000', value: '0-120000'   },
  { label: 'Hasta $150,000', value: '0-150000'   },
  { label: 'Más de $150,000', value: '150000-9999999' },
]

function parsePriceDynamic(query: string) {
  const raw = query.replace(/[^0-9]/g, '')
  const num = parseInt(raw, 10)
  if (!raw || isNaN(num) || num <= 0) return null
  return {
    label: `Hasta $${num.toLocaleString('en-US')}`,
    value: `0-${num}`,
  }
}

export function HomePage() {
  usePageTitle()
  const navigate = useNavigate()
  const featuredVehicles = useMemo(() => getFeaturedVehicles(), [])

  const [searchTab, setSearchTab] = useState<'basic' | 'advanced'>('basic')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [vehicleType, setVehicleType] = useState('')
  const [keyword, setKeyword] = useState('')

  // ── Gallery ──────────────────────────────────────────
  const processRef = useRef<HTMLDivElement>(null)
  const [processVisible, setProcessVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [carX, setCarX] = useState('8%')
  const [lineW, setLineW] = useState('0%')
  const [carAnim, setCarAnim] = useState(true)
  const [processKey, setProcessKey] = useState(0)
  const stepCardRefs = useRef<(HTMLDivElement | null)[]>([])
  // Mobile scroll-driven
  const stepCardMobileRefs = useRef<(HTMLDivElement | null)[]>([])
  const [mobileActiveStep, setMobileActiveStep] = useState(-1)
  const [mobileCarY, setMobileCarY] = useState('8%')
  const [mobileLineH, setMobileLineH] = useState('0%')

  useEffect(() => {
    const el = processRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setProcessVisible(true)
          setProcessKey(k => k + 1)
        } else {
          setProcessVisible(false)
          setCarAnim(false)
          setCarX('8%'); setLineW('0%')
          setActiveStep(-1)
        }
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!processVisible) return
    const bounce = (i: number) => {
      setActiveStep(i)
      for (const refs of [stepCardRefs, stepCardMobileRefs]) {
        const card = refs.current[i]
        if (card) {
          card.classList.remove('step-pop')
          void card.offsetWidth
          card.classList.add('step-pop')
        }
      }
    }
    setCarAnim(true)
    const timers = [
      setTimeout(() => setCarX('12.5%'),                                             0),
      setTimeout(() => bounce(0),                                                 1100),
      setTimeout(() => { setCarX('37.5%'); setLineW('25%') },                    1300),
      setTimeout(() => bounce(1),                                                 2400),
      setTimeout(() => { setCarX('62.5%'); setLineW('50%') },                    2600),
      setTimeout(() => bounce(2),                                                 3700),
      setTimeout(() => { setCarX('87.5%'); setLineW('75%') },                    3900),
      setTimeout(() => bounce(3),                                                 5000),
      setTimeout(() => { setCarAnim(false); setCarX('8%'); setLineW('0%'); setActiveStep(-1) }, 5700),
      setTimeout(() => { setCarAnim(true); setProcessKey(k => k + 1) },          5850),
    ]
    return () => timers.forEach(clearTimeout)
  }, [processVisible, processKey])

  // Mobile: scroll-driven — car tracks whichever card is closest to the viewport center
  useEffect(() => {
    let lastActive = -1

    const update = () => {
      const mid = window.innerHeight / 2
      let closest = -1
      let minDist = Infinity

      stepCardMobileRefs.current.forEach((card, i) => {
        if (!card) return
        const r = card.getBoundingClientRect()
        if (r.bottom < 0 || r.top > window.innerHeight) return
        const dist = Math.abs(r.top + r.height / 2 - mid)
        if (dist < minDist) { minDist = dist; closest = i }
      })

      if (closest === -1 || closest === lastActive) return
      lastActive = closest

      setMobileActiveStep(closest)
      setMobileCarY(`${12.5 + closest * 25}%`)
      setMobileLineH(`${closest * 25}%`)

      const card = stepCardMobileRefs.current[closest]
      if (card) {
        card.classList.remove('step-pop')
        void card.offsetWidth
        card.classList.add('step-pop')
      }
    }

    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const splitRef = useRef<HTMLDivElement>(null)
  const [splitVisible, setSplitVisible] = useState(false)
  useEffect(() => {
    const el = splitRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { setSplitVisible(e.isIntersecting) },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const featuredRef = useRef<HTMLDivElement>(null)
  const [featuredVisible, setFeaturedVisible] = useState(false)
  const brandsRef = useRef<HTMLElement>(null)
  const [brandsVisible, setBrandsVisible] = useState(false)
  useEffect(() => {
    const pairs: [React.RefObject<Element | null>, (v: boolean) => void, number][] = [
      [featuredRef, setFeaturedVisible, 0.1],
      [brandsRef,   setBrandsVisible,   0.1],
    ]
    const instances = pairs.map(([ref, setter, threshold]) => {
      const el = ref.current
      if (!el) return null
      const obs = new IntersectionObserver(([e]) => setter(e.isIntersecting), { threshold })
      obs.observe(el)
      return obs
    })
    return () => instances.forEach(obs => obs?.disconnect())
  }, [])

  const galleryOuterRef = useRef<HTMLDivElement>(null)
  const [galleryIdx, setGalleryIdx] = useState(0)
  const [galleryAnim, setGalleryAnim] = useState(true)
  const [itemW, setItemW] = useState(0)

  const galleryImages = useMemo(
    () => VEHICLES.slice(0, 10).map(v => ({ src: v.image, label: `${v.brand} ${v.model}`, year: v.year })),
    []
  )
  const extImages = useMemo(
    () => [...galleryImages, galleryImages[0]],
    [galleryImages]
  )

  const handleGalleryPrev = () => {
    setGalleryAnim(false)
    setGalleryIdx(i => (i - 1 + galleryImages.length) % galleryImages.length)
    setTimeout(() => setGalleryAnim(true), 50)
  }
  const handleGalleryNext = () => {
    setGalleryAnim(true)
    setGalleryIdx(i => i + 1)
  }

  useEffect(() => {
    const measure = () => {
      if (!galleryOuterRef.current) return
      setItemW(galleryOuterRef.current.offsetWidth)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (galleryOuterRef.current) ro.observe(galleryOuterRef.current)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const t = setInterval(() => setGalleryIdx(i => i + 1), 3000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (galleryIdx >= galleryImages.length) {
      const t = setTimeout(() => { setGalleryAnim(false); setGalleryIdx(0) }, 700)
      return () => clearTimeout(t)
    }
  }, [galleryIdx, galleryImages.length])

  useEffect(() => {
    if (!galleryAnim) {
      const t = setTimeout(() => setGalleryAnim(true), 50)
      return () => clearTimeout(t)
    }
  }, [galleryAnim])
  // ─────────────────────────────────────────────────────

  const availableModels = useMemo(() => {
    const filtered = brand
      ? VEHICLES.filter((v) => v.brand === brand)
      : VEHICLES
    return Array.from(new Set(filtered.map((v) => v.model))).sort()
  }, [brand])

  const availableYears = useMemo(() => {
    const years: string[] = []
    for (let y = 2027; y >= 1980; y--) years.push(String(y))
    return years
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (brand) params.set('marca', brand)
    if (model) params.set('modelo', model)
    if (year) params.set('anio', year)
    if (priceRange) params.set('precio', priceRange)
    if (vehicleType) params.set('tipo', vehicleType)
    if (keyword.trim()) params.set('q', keyword.trim())
    const qs = params.toString()
    navigate(qs ? `/inventario?${qs}` : '/inventario')
  }

  return (
    <div className="min-h-screen bg-white text-[#080808]">
      <Navbar />

      {/* ================= HERO SECTION (Image 1) ================= */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        {/* Background Automotive Photography */}
        <div className="relative min-h-[100svh] w-full flex flex-col">
          <div className="absolute inset-0">
            <img
              src="./images/hero-lexus.jpg"
              alt="Lexus LX negro en sala arquitectónica moderna"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[70%_center] lg:object-[72%_center]"
            />
            {/* Dark overlay for text legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/55 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/45" />
          </div>

          {/* Main Hero Copy */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex items-center px-5 sm:px-8 lg:px-12 pt-32 pb-28 lg:pt-36 lg:pb-32">
            <div className="max-w-[540px] animate-fade-in">
              <p className="text-[11px] sm:text-[12px] font-medium tracking-[0.22em] text-white/70 uppercase">
                Importación de vehículos premium
              </p>
              {/* Mobile headline — punchy, big, emotional */}
              <h1 className="sm:hidden mt-4 text-[44px] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
                El auto que mereces.<br />Ya llegó.
              </h1>
              {/* Desktop headline */}
              <h1 className="hidden sm:block mt-4 text-[50px] lg:text-[58px] font-semibold leading-[1.04] tracking-[-0.04em] text-white">
                El auto que mereces.<br />Ya llegó.
              </h1>
              {/* Mobile subtext */}
              <p className="sm:hidden mt-5 text-[15px] font-light leading-relaxed text-white/75">
                Calidad importada. Financiamiento accesible.<br />Entrega inmediata.
              </p>
              {/* Desktop subtext */}
              <p className="hidden sm:block mt-5 max-w-[440px] text-[16px] font-light leading-relaxed text-white/75">
                Importamos vehículos de alta gama con el mejor respaldo, transparencia y financiación a tu medida.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/inventario"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[14px] font-medium text-[#080808] transition-all duration-200 hover:bg-[#EAEAEA] active:scale-[0.98]"
                >
                  <span>Ver Inventario</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= FLOATING SEARCH BAR (Overlapping Hero & Light Section) ================= */}
      <section className="relative z-20 flow-root bg-[#F8F8F8] pb-16 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="-mt-14 sm:-mt-16 rounded-[20px] liquid-glass-search p-5 sm:p-7 text-white">
            {/* Tabs */}
            <div className="flex items-center gap-6 border-b border-white/15 pb-3.5">
              <button
                type="button"
                onClick={() => setSearchTab('basic')}
                className={`relative inline-flex items-center gap-2 text-[13.5px] font-medium transition-colors cursor-pointer pb-1 ${
                  searchTab === 'basic'
                    ? 'text-white after:absolute after:left-0 after:right-0 after:-bottom-[15px] after:h-[2px] after:bg-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Search className="h-4 w-4" strokeWidth={1.8} />
                <span>Buscar vehículo</span>
              </button>

              <button
                type="button"
                onClick={() => setSearchTab('advanced')}
                className={`relative inline-flex items-center gap-2 text-[13.5px] font-medium transition-colors cursor-pointer pb-1 ${
                  searchTab === 'advanced'
                    ? 'text-white after:absolute after:left-0 after:right-0 after:-bottom-[15px] after:h-[2px] after:bg-white'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.8} />
                <span>Búsqueda avanzada</span>
              </button>
            </div>

            {/* Filter Form */}
            <form onSubmit={handleSearch} className="mt-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 items-end">
                {/* Brand */}
                <div className="lg:col-span-3">
                  <label
                    htmlFor="home-brand"
                    className="block text-[12px] font-medium text-white/70 mb-1.5"
                  >
                    Marca
                  </label>
                  <Combobox
                    id="home-brand"
                    options={BRANDS}
                    value={brand}
                    onChange={(val) => { setBrand(val); setModel('') }}
                    placeholder="Ej. Lexus, Toyota…"
                    emptyLabel="Todas las marcas"
                  />
                </div>

                {/* Model */}
                <div className="lg:col-span-3">
                  <label
                    htmlFor="home-model"
                    className="block text-[12px] font-medium text-white/70 mb-1.5"
                  >
                    Modelo
                  </label>
                  <Combobox
                    id="home-model"
                    options={availableModels}
                    value={model}
                    onChange={setModel}
                    placeholder="Ej. IS 250, Corolla…"
                    emptyLabel="Todos los modelos"
                  />
                </div>

                {/* Year */}
                <div className="lg:col-span-2">
                  <label
                    htmlFor="home-year"
                    className="block text-[12px] font-medium text-white/70 mb-1.5"
                  >
                    Año
                  </label>
                  <Combobox
                    id="home-year"
                    options={availableYears}
                    value={year}
                    onChange={setYear}
                    placeholder="Ej. 2024…"
                    emptyLabel="Cualquier año"
                  />
                </div>

                {/* Price */}
                <div className="lg:col-span-2">
                  <label
                    htmlFor="home-price"
                    className="block text-[12px] font-medium text-white/70 mb-1.5"
                  >
                    Precio
                  </label>
                  <Combobox
                    id="home-price"
                    options={PRICE_OPTIONS}
                    value={priceRange}
                    onChange={setPriceRange}
                    placeholder="Ej. 35000…"
                    emptyLabel="Cualquier precio"
                    dynamicOption={parsePriceDynamic}
                  />
                </div>

                {/* Submit – hidden on mobile when advanced tab is active */}
                <div className={`lg:col-span-2 ${searchTab === 'advanced' ? 'hidden sm:block' : ''}`}>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-white/90 px-5 py-3 text-[14px] font-medium text-[#080808] transition-all duration-200 hover:bg-white active:scale-[0.98] cursor-pointer"
                  >
                    <span>Buscar</span>
                    <Search className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>
              </div>

              {/* Advanced Options */}
              {searchTab === 'advanced' && (
                <div className="mt-4 grid grid-cols-1 gap-4 border-t border-white/15 pt-4 sm:grid-cols-2 animate-fade-in">
                  <div>
                    <label
                      htmlFor="home-type"
                      className="block text-[12px] font-medium text-white/70 mb-1.5"
                    >
                      Tipo de vehículo
                    </label>
                    <div className="relative">
                      <select
                        id="home-type"
                        value={vehicleType}
                        onChange={(e) => setVehicleType(e.target.value)}
                        className="w-full appearance-none rounded-[12px] border border-white/20 bg-white/10 px-4 py-3 pr-10 text-[14px] text-white outline-none focus:border-white/60 focus:ring-2 focus:ring-white/20"
                      >
                        <option value="">Todos los tipos</option>
                        {VEHICLE_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-keyword"
                      className="block text-[12px] font-medium text-white/70 mb-1.5"
                    >
                      Palabra clave (versión, color o tracción)
                    </label>
                    <input
                      id="home-keyword"
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="Ej. AMG, xDrive, K5, Diésel..."
                      className="w-full rounded-[12px] border border-white/20 bg-white/10 px-4 py-3 text-[14px] text-white placeholder:text-white/50 outline-none focus:border-white/60 focus:ring-2 focus:ring-white/20"
                    />
                  </div>

                  {/* Mobile-only submit at the bottom of advanced fields */}
                  <div className="col-span-full sm:hidden">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-white/90 px-5 py-3 text-[14px] font-medium text-[#080808] transition-all duration-200 hover:bg-white active:scale-[0.98] cursor-pointer"
                    >
                      <span>Buscar</span>
                      <Search className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* ================= FEATURED INVENTORY ================= */}
          <div ref={featuredRef} className="mt-16 sm:mt-20">
            <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 fade-up ${featuredVisible ? 'in-view' : ''}`}>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#737373] uppercase">
                  Inventario destacado
                </p>
                <h2 className="mt-2 text-[30px] sm:text-[36px] font-semibold tracking-[-0.025em] text-[#080808]">
                  Vehículos disponibles
                </h2>
              </div>
              <Link
                to="/inventario"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#080808] hover:opacity-70 transition-opacity"
              >
                <span>Ver todo el inventario</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredVehicles.map((vehicle, i) => (
                <div key={vehicle.id} className={`fade-up ${featuredVisible ? 'in-view' : ''}`} style={{ transitionDelay: `${100 + i * 100}ms` }}>
                  <VehicleCard vehicle={vehicle} variant="home" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPLORE BY BRAND ================= */}
      <section ref={brandsRef} className="bg-white py-16 sm:py-24 border-t border-[#EAEAEA]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 fade-up ${brandsVisible ? 'in-view' : ''}`}>
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#737373] uppercase">
                Catálogo curado
              </p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#080808]">
                Explorar por marca
              </h2>
            </div>
            <p className="max-w-md text-[14px] text-[#737373]">
              Desde sedanes y SUVs de uso diario hasta modelos insignia de alto desempeño.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
            {BRANDS.map((b, i) => {
              const count = VEHICLES.filter((v) => v.brand === b).length
              return (
                <div key={b} className={`${i % 2 === 0 ? 'slide-from-left' : 'slide-from-right'} ${brandsVisible ? 'in-view' : ''}`} style={{ transitionDelay: `${Math.floor(i / 2) * 110}ms` }}>
                <Link
                  to={`/inventario?marca=${encodeURIComponent(b)}`}
                  aria-label={`Ver vehículos ${b}`}
                  className="group flex min-h-32 flex-col items-center justify-center rounded-[16px] border border-[#E5E5E5] bg-[#F8F8F8] p-4 sm:p-5 transition-all duration-200 hover:border-[#080808]/40 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-16 w-full items-center justify-center">
                    <img
                      src={`./images/brands/${b.toLowerCase()}.svg`}
                      alt=""
                      width={96}
                      height={56}
                      loading="lazy"
                      className="h-14 w-24 max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-3 text-[12px] text-[#737373]">
                    {count} {count === 1 ? 'unidad' : 'unidades'}
                  </span>
                </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================= VEHICLE GALLERY ================= */}
      <section className="relative bg-[#080808] overflow-hidden">
        {/* Slide strip */}
        <div ref={galleryOuterRef} className="w-full overflow-hidden">
          <div
            className="flex"
            style={{
              transform: itemW ? `translateX(${-galleryIdx * itemW}px)` : 'none',
              transition: galleryAnim ? 'transform 0.75s cubic-bezier(0.25,0.46,0.45,0.94)' : 'none',
              willChange: 'transform',
            }}
          >
            {extImages.map((img, i) => (
              <div
                key={i}
                style={{ flex: `0 0 ${itemW || window.innerWidth}px`, width: `${itemW || window.innerWidth}px` }}
                className="relative aspect-[16/9] overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="absolute bottom-20 sm:bottom-24 left-0 right-0 text-center pointer-events-none">
          <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.3em] text-white/45 uppercase mb-2">
            {galleryImages[galleryIdx % galleryImages.length]?.year}
          </p>
          <h3 className="text-[26px] sm:text-[42px] font-light tracking-tight text-white">
            {galleryImages[galleryIdx % galleryImages.length]?.label}
          </h3>
        </div>

        {/* Arrows */}
        <button
          onClick={handleGalleryPrev}
          aria-label="Anterior"
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-8 w-8" strokeWidth={1.5} />
        </button>
        <button
          onClick={handleGalleryNext}
          aria-label="Siguiente"
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
        >
          <ChevronRight className="h-8 w-8" strokeWidth={1.5} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-7 left-0 right-0 flex justify-center gap-1.5 z-10">
          {galleryImages.map((_, i) => (
            <button
              key={i}
              onClick={() => { setGalleryAnim(true); setGalleryIdx(i) }}
              aria-label={`Slide ${i + 1}`}
              className={`h-[3px] rounded-full transition-all duration-300 ${
                i === galleryIdx % galleryImages.length
                  ? 'w-7 bg-white'
                  : 'w-3.5 bg-white/35'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================= IMPORT PROCESS ================= */}
      <section ref={processRef} className="bg-[#F8F8F8] py-16 sm:py-24 border-t border-[#EAEAEA]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#737373] uppercase">Cómo trabajamos</p>
            <h2 className="mt-2 text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#080808]">
              Un proceso claro de principio a fin
            </h2>
          </div>

          {/* ── Road animation (desktop only) ── */}
          <div className="relative hidden lg:block h-16 mt-14">
            {/* Track base */}
            <div className="absolute top-1/2 left-[12.5%] right-[12.5%] h-[2px] -translate-y-1/2 bg-[#E0E0E0] rounded-full" />

            {/* Animated fill */}
            <div
              className="absolute top-1/2 left-[12.5%] h-[2px] -translate-y-1/2 bg-[#080808] rounded-full"
              style={{ width: lineW, transition: carAnim ? 'width 1.1s cubic-bezier(0.4,0,0.2,1)' : 'none' }}
            />

            {/* Nodes */}
            {[0,1,2,3].map(i => (
              <div
                key={i}
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                  activeStep >= i
                    ? 'bg-[#080808] border-[#080808] scale-125'
                    : 'bg-white border-[#CCCCCC]'
                }`}
                style={{ left: `${12.5 + i * 25}%` }}
              />
            ))}

            {/* Car */}
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              style={{ left: carX, transition: carAnim ? 'left 1.1s cubic-bezier(0.4,0,0.2,1)' : 'none' }}
            >
              {/* Simple inline SVG car */}
              <svg width="44" height="22" viewBox="0 0 44 22" fill="none">
                <rect x="2" y="9" width="40" height="11" rx="3" fill="#080808"/>
                <path d="M8 9 L13 2 L31 2 L36 9Z" fill="#080808"/>
                <rect x="14" y="3" width="7" height="5" rx="1" fill="rgba(180,220,255,0.5)"/>
                <rect x="23" y="3" width="7" height="5" rx="1" fill="rgba(180,220,255,0.5)"/>
                <circle cx="11" cy="20" r="3" fill="#444"/>
                <circle cx="33" cy="20" r="3" fill="#444"/>
                <rect x="38" y="12" width="4" height="3" rx="1" fill="#FFAA00"/>
                <rect x="2"  y="12" width="3" height="3" rx="1" fill="#FF4444"/>
              </svg>
            </div>
          </div>

          {/* ── Mobile/tablet: vertical road ── */}
          <div className="lg:hidden mt-10 flex gap-4">
            {/* Vertical road strip */}
            <div className="relative w-9 shrink-0">
              {/* Track base */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[12.5%] bottom-[12.5%] w-[2px] bg-[#E0E0E0] rounded-full" />
              {/* Animated fill */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-[12.5%] w-[2px] bg-[#080808] rounded-full"
                style={{ height: mobileLineH, transition: 'height 0.7s cubic-bezier(0.4,0,0.2,1)' }}
              />
              {/* Nodes */}
              {[0,1,2,3].map(i => (
                <div
                  key={i}
                  className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                    mobileActiveStep >= i ? 'bg-[#080808] border-[#080808] scale-125' : 'bg-white border-[#CCCCCC]'
                  }`}
                  style={{ top: `${12.5 + i * 25}%` }}
                />
              ))}
              {/* Car — rotated 90° to face downward */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ top: mobileCarY, transition: 'top 0.7s cubic-bezier(0.4,0,0.2,1)' }}
              >
                <svg width="30" height="15" viewBox="0 0 44 22" fill="none" style={{ transform: 'rotate(90deg)', transformOrigin: 'center' }}>
                  <rect x="2" y="9" width="40" height="11" rx="3" fill="#080808"/>
                  <path d="M8 9 L13 2 L31 2 L36 9Z" fill="#080808"/>
                  <rect x="14" y="3" width="7" height="5" rx="1" fill="rgba(180,220,255,0.5)"/>
                  <rect x="23" y="3" width="7" height="5" rx="1" fill="rgba(180,220,255,0.5)"/>
                  <circle cx="11" cy="20" r="3" fill="#444"/>
                  <circle cx="33" cy="20" r="3" fill="#444"/>
                  <rect x="38" y="12" width="4" height="3" rx="1" fill="#FFAA00"/>
                  <rect x="2"  y="12" width="3" height="3" rx="1" fill="#FF4444"/>
                </svg>
              </div>
            </div>

            {/* Cards column */}
            <div className="flex-1 flex flex-col gap-5">
              {PROCESS_STEPS.map((item, i) => (
                <div
                  key={item.step}
                  ref={el => { stepCardMobileRefs.current[i] = el }}
                  className={`flex flex-col rounded-[18px] border bg-white p-6 transition-colors duration-500 ${
                    mobileActiveStep >= i ? 'border-[#080808]' : 'border-[#E5E5E5]'
                  }`}
                >
                  <span className={`text-[12px] font-semibold tracking-[0.18em] transition-colors duration-500 ${
                    mobileActiveStep >= i ? 'text-[#080808]' : 'text-[#CCCCCC]'
                  }`}>
                    {item.step}
                  </span>
                  <div className="mt-6">
                    <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#080808]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#737373]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Desktop: 4-column grid ── */}
          <div className="hidden lg:grid mt-2 grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, i) => (
              <div
                key={item.step}
                ref={el => { stepCardRefs.current[i] = el }}
                className={`flex flex-col rounded-[18px] border bg-white p-6 transition-colors duration-500 ${
                  activeStep >= i ? 'border-[#080808]' : 'border-[#E5E5E5]'
                }`}
              >
                <span className={`text-[12px] font-semibold tracking-[0.18em] transition-colors duration-500 ${
                  activeStep >= i ? 'text-[#080808]' : 'text-[#CCCCCC]'
                }`}>
                  {item.step}
                </span>
                <div className="mt-6">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[#080808]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#737373]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINANCING & ABOUT SPLIT ================= */}
      <section ref={splitRef} className="bg-[#F4F4F4] py-16 sm:py-24 border-t border-[#E0E0E0]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

          {/* Stats strip */}
          <div className="mb-12 grid grid-cols-3 gap-4 sm:gap-8">
            {[
              { value: '24+', label: 'Vehículos en inventario' },
              { value: '8',   label: 'Marcas disponibles' },
              { value: '100%', label: 'Historial verificado' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className={`text-[32px] sm:text-[48px] font-bold tracking-tight text-[#080808] transition-all duration-700 ${splitVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${i * 120}ms` }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-[12px] sm:text-[13px] text-[#737373]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Financing card */}
            <div className={`split-card animated-card-bg slide-from-left ${splitVisible ? 'in-view' : ''} flex flex-col justify-between rounded-[24px] p-8 sm:p-10 text-white`}>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.28em] text-white/40 uppercase">
                  Financiamiento
                </p>
                <h2 className="mt-4 text-[26px] sm:text-[32px] font-light leading-tight tracking-[-0.02em]">
                  Estrena tu vehículo con cuotas diseñadas a tu medida.
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-white/60">
                  Trabajamos con las principales entidades financieras del país. Simula tu inicial, plazo y cuota mensual en segundos.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  to="/financiamiento"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-medium text-[#080808] transition-colors hover:bg-[#EAEAEA]"
                >
                  <span>Calcular financiamiento</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* About card */}
            <div className={`split-card slide-from-right ${splitVisible ? 'in-view' : ''} flex flex-col justify-between rounded-[24px] border border-[#E0E0E0] bg-white p-8 sm:p-10`}>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.28em] text-[#AAAAAA] uppercase">
                  Sobre 056 Auto Gallery
                </p>
                <h2 className="mt-4 text-[26px] sm:text-[32px] font-light leading-tight tracking-[-0.02em] text-[#080808]">
                  Transparencia verificable en cada vehículo que importamos.
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-[#737373]">
                  Cada unidad en nuestra sala cuenta con historial documentado, inspección técnica completa y asesoría directa sin intermediarios.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/nosotros"
                  className="inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#222]"
                >
                  <span>Conocer nuestra historia</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl('Hola, quiero recibir asesoría personalizada en 056 Auto Gallery.')}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#080808] hover:opacity-60 transition-opacity"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Contactar un asesor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
