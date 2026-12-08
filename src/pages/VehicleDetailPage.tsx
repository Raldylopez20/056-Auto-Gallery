import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calculator,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Cog,
  Compass,
  Cpu,
  Fuel,
  Gauge,
  Heart,
  Maximize2,
  Share2,
  X,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { VehicleCard } from '../components/VehicleCard'
import { ZoomableImage } from '../components/ZoomableImage'
import { getVehicleBySlug, VEHICLES } from '../data/vehicles'
import { buildWhatsAppUrl, formatPrice } from '../config/site'
import { useFavorites } from '../context/FavoritesContext'
import { usePageTitle } from '../hooks/usePageTitle'

type DetailTab = 'info' | 'equipment' | 'gallery' | 'financing'

export function VehicleDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const vehicle = slug ? getVehicleBySlug(slug) : undefined
  const { isFavorite, toggleFavorite } = useFavorites()
  usePageTitle(vehicle ? `${vehicle.brand} ${vehicle.model} ${vehicle.year}` : 'Vehículo')

  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState<DetailTab>('info')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [testDriveOpen, setTestDriveOpen] = useState(false)
  const [testDriveSubmitted, setTestDriveSubmitted] = useState(false)

  // Financing simulator state bound to this vehicle
  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [months, setMonths] = useState(60)
  const [annualRate, setAnnualRate] = useState(10.5)

  // Touch swipe tracking for gallery
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)
  const suppressImageClick = useRef(false)
  const tabsSectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setActiveImage(0)
    setActiveTab('info')
    setLightboxOpen(false)
    setTestDriveOpen(false)
    setTestDriveSubmitted(false)
  }, [slug])

  // Keyboard navigation for gallery / lightbox
  useEffect(() => {
    if (!vehicle) return
    const total = vehicle.gallery.length
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false)
        if (e.key === 'ArrowRight') setActiveImage((i) => (i + 1) % total)
        if (e.key === 'ArrowLeft') setActiveImage((i) => (i - 1 + total) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxOpen, vehicle])

  const similarVehicles = useMemo(() => {
    if (!vehicle) return []
    return VEHICLES.filter(
      (v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.type === vehicle.type),
    ).slice(0, 4)
  }, [vehicle])

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Navbar />
        <main className="flex-1 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 text-center">
          <h1 className="text-[28px] font-semibold text-[#080808]">
            Vehículo no encontrado
          </h1>
          <p className="mt-2 text-[15px] text-[#737373]">
            Esta unidad ya no está disponible o el enlace es incorrecto.
          </p>
          <Link
            to="/inventario"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-[14px] font-medium text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al inventario</span>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const liked = isFavorite(vehicle.id)
  const totalImages = vehicle.gallery.length

  const goPrev = () => setActiveImage((i) => (i - 1 + totalImages) % totalImages)
  const goNext = () => setActiveImage((i) => (i + 1) % totalImages)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
    suppressImageClick.current = false
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    const deltaY = e.changedTouches[0].clientY - (touchStartY.current ?? e.changedTouches[0].clientY)
    suppressImageClick.current = Math.abs(delta) > 10 || Math.abs(deltaY) > 10
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext()
      else goPrev()
    }
    touchStartX.current = null
  }

  const handleShare = async () => {
    const shareUrl = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${vehicle.brand} ${vehicle.model} ${vehicle.trim} ${vehicle.year}`,
          url: shareUrl,
        })
      } else {
        await navigator.clipboard.writeText(shareUrl)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2200)
      }
    } catch {
      // User cancelled share
    }
  }

  const downPaymentAmount = Math.round((vehicle.price * downPaymentPct) / 100)
  const financedAmount = vehicle.price - downPaymentAmount
  const monthlyRate = annualRate / 100 / 12
  const monthlyPayment =
    monthlyRate === 0
      ? Math.round(financedAmount / months)
      : Math.round(
          (financedAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
            (Math.pow(1 + monthlyRate, months) - 1),
        )

  const whatsappQuoteMessage = `Hola, me interesa cotizar el ${vehicle.brand} ${vehicle.model} ${vehicle.trim} ${vehicle.year} (${formatPrice(vehicle.price)}). ¿Podrían darme más detalles?`

  return (
    <div className="min-h-screen bg-white text-[#080808] flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-6 pb-16 sm:pb-24">
        {/* ================= BREADCRUMB (Image 2 Right) ================= */}
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-2 text-[13px] text-[#737373]"
        >
          <Link
            to="/inventario"
            className="inline-flex items-center gap-1.5 text-[#525252] hover:text-[#080808] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Inventario</span>
          </Link>
          <span>›</span>
          <Link
            to={`/inventario?marca=${encodeURIComponent(vehicle.brand)}`}
            className="hover:text-[#080808] transition-colors"
          >
            {vehicle.brand}
          </Link>
          <span>›</span>
          <span className="font-medium text-[#080808]">
            {vehicle.brand} {vehicle.model} {vehicle.trim} {vehicle.year}
          </span>
        </nav>

        {/* ================= TOP HERO SPLIT: GALLERY + COMMERCIAL CARD ================= */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Gallery (8 cols) */}
          <div className="lg:col-span-8">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#121212] select-none"
            >
              <button
                type="button"
                aria-label={`Ampliar foto ${activeImage + 1} de ${vehicle.brand} ${vehicle.model}`}
                onClick={(event) => {
                  if (event.detail === 0 || !suppressImageClick.current) setLightboxOpen(true)
                  suppressImageClick.current = false
                }}
                className="absolute inset-0 h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
              >
                <img
                  src={vehicle.gallery[activeImage]}
                  alt={`${vehicle.brand} ${vehicle.model} vista ${activeImage + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              </button>

              {/* Expand Fullscreen */}
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Ver en pantalla completa"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#080808] shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" strokeWidth={1.8} />
              </button>

              {/* Prev / Next Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Foto anterior"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#080808] shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Foto siguiente"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#080808] shadow-sm transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
              </button>

              {/* Counter Pill */}
              <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-black/60 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
                {activeImage + 1} / {totalImages}
              </span>
            </div>

            {/* Horizontal Thumbnails */}
            <div className="mt-3.5 grid grid-cols-5 gap-2.5 sm:gap-3">
              {vehicle.gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Ver imagen ${idx + 1}`}
                  className={`relative aspect-[16/10] overflow-hidden rounded-[12px] border-2 transition-all cursor-pointer ${
                    activeImage === idx
                      ? 'border-[#080808] opacity-100'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Commercial Info Card (4 cols) */}
          <aside className="lg:col-span-4 rounded-[20px] border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-7 lg:sticky lg:top-28">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#737373]">
                  {vehicle.brand}
                </p>
                <h1 className="mt-1 text-[28px] sm:text-[32px] font-semibold leading-tight tracking-[-0.025em] text-[#080808]">
                  {vehicle.brand} {vehicle.model}
                </h1>
                <p className="mt-1 text-[15px] text-[#737373]">
                  {vehicle.trim} {vehicle.year}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite(vehicle.id)}
                  aria-label={liked ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                    liked
                      ? 'border-[#080808] bg-[#080808] text-white'
                      : 'border-[#E5E5E5] bg-white text-[#080808] hover:border-[#080808]'
                  }`}
                >
                  <Heart
                    className="h-4 w-4"
                    strokeWidth={1.8}
                    fill={liked ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Compartir vehículo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] bg-white text-[#080808] hover:border-[#080808] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Share2 className="h-4 w-4" strokeWidth={1.8} />
                  )}
                </button>
              </div>
            </div>

            {copied && (
              <p className="mt-2 text-[12px] font-medium text-[#080808]">
                Enlace copiado al portapapeles.
              </p>
            )}

            <p className="mt-5 text-[32px] font-semibold tabular-nums tracking-[-0.025em] text-[#080808]">
              {formatPrice(vehicle.price)}
            </p>
            <p className="mt-1 text-[13px] text-[#737373]">
              Cuota estimada desde {formatPrice(monthlyPayment)}/mes
            </p>

            {/* Primary Actions (exact to Image 2 Right) */}
            <div className="mt-6 space-y-3">
              <a
                href={buildWhatsAppUrl(whatsappQuoteMessage)}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#080808] px-5 py-3.5 text-[14px] font-medium text-white transition-all hover:bg-[#222222] active:scale-[0.99]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Cotizar este vehículo</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('financing')
                  tabsSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="flex w-full items-center justify-center gap-2.5 rounded-[12px] border border-[#E5E5E5] bg-white px-5 py-3.5 text-[14px] font-medium text-[#080808] transition-colors hover:border-[#080808] cursor-pointer"
              >
                <Calculator className="h-4 w-4" strokeWidth={1.8} />
                <span>Financiamiento</span>
              </button>

              <button
                type="button"
                onClick={() => setTestDriveOpen(true)}
                className="flex w-full items-center justify-center gap-2.5 rounded-[12px] border border-[#E5E5E5] bg-white px-5 py-3.5 text-[14px] font-medium text-[#080808] transition-colors hover:border-[#080808] cursor-pointer"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.8} />
                <span>Agendar prueba de manejo</span>
              </button>
            </div>
          </aside>
        </div>

        {/* ================= TECHNICAL TABS ================= */}
        <div ref={tabsSectionRef} className="mt-12 sm:mt-16">
          <div className="flex items-center gap-7 sm:gap-10 border-b border-[#E5E5E5] overflow-x-auto">
            {(
              [
                { id: 'info', label: 'Información' },
                { id: 'equipment', label: 'Equipamiento' },
                { id: 'gallery', label: 'Galería' },
                { id: 'financing', label: 'Financiamiento' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative whitespace-nowrap pb-4 text-[14.5px] transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'font-semibold text-[#080808] after:absolute after:left-0 after:right-0 after:-bottom-[1px] after:h-[2px] after:bg-[#080808]'
                    : 'font-normal text-[#737373] hover:text-[#080808]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 1: INFORMACIÓN */}
          {activeTab === 'info' && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 animate-fade-in">
              <div className="lg:col-span-8 space-y-8">
                <div>
                  <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#080808]">
                    Descripción
                  </h2>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#525252]">
                    {vehicle.description}
                  </p>
                </div>

                <div>
                  <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#080808]">
                    Especificaciones
                  </h2>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 rounded-[18px] bg-[#F8F8F8] border border-[#EAEAEA] p-5 sm:p-6">
                    {[
                      { icon: Cpu, label: 'Motor', value: vehicle.specs.engine },
                      { icon: Gauge, label: 'Potencia', value: vehicle.specs.horsepower },
                      { icon: Cog, label: 'Transmisión', value: vehicle.specs.transmission },
                      { icon: Compass, label: 'Tracción', value: vehicle.specs.drivetrain },
                      { icon: Fuel, label: 'Combustible', value: vehicle.specs.fuel },
                      { icon: Gauge, label: 'Kilometraje', value: vehicle.specs.mileage },
                    ].map((spec) => {
                      const Icon = spec.icon
                      return (
                        <div key={spec.label} className="flex items-start gap-3">
                          <Icon
                            className="h-4 w-4 mt-1 shrink-0 text-[#525252]"
                            strokeWidth={1.7}
                          />
                          <div>
                            <p className="text-[12px] font-medium text-[#737373]">
                              {spec.label}
                            </p>
                            <p className="mt-0.5 text-[14px] font-medium text-[#080808]">
                              {spec.value}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Right: General Info Table */}
              <div className="lg:col-span-4 rounded-[18px] bg-[#F8F8F8] border border-[#EAEAEA] p-6">
                <h2 className="text-[17px] font-semibold tracking-[-0.015em] text-[#080808]">
                  Información general
                </h2>
                <dl className="mt-4 divide-y divide-[#E5E5E5] text-[13.5px]">
                  {[
                    ['Año', String(vehicle.year)],
                    ['Color exterior', vehicle.generalInfo.exteriorColor],
                    ['Color interior', vehicle.generalInfo.interiorColor],
                    ['Tipo', vehicle.type],
                    ['Puertas', String(vehicle.generalInfo.doors)],
                    ['Pasajeros', String(vehicle.generalInfo.passengers)],
                    ['Origen', vehicle.generalInfo.origin],
                    ['Número de chasis (VIN)', vehicle.generalInfo.vin],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <dt className="text-[#737373]">{label}</dt>
                      <dd className="text-right font-medium text-[#080808]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {/* TAB 2: EQUIPAMIENTO */}
          {activeTab === 'equipment' && (
            <div className="mt-8 animate-fade-in">
              <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-[#080808]">
                Equipamiento destacado
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {vehicle.equipment.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[14px] border border-[#EAEAEA] bg-[#F8F8F8] px-4 py-3.5 text-[14px] text-[#080808]"
                  >
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#080808]" strokeWidth={2} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* TAB 3: GALERÍA */}
          {activeTab === 'gallery' && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-fade-in">
              {vehicle.gallery.map((src, idx) => (
                <button
                  key={`${src}-grid-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImage(idx)
                    setLightboxOpen(true)
                  }}
                  className="group relative aspect-[16/10] overflow-hidden rounded-[16px] bg-[#121212] cursor-pointer"
                >
                  <img
                    src={src}
                    alt={`${vehicle.brand} ${vehicle.model} foto ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              ))}
            </div>
          )}

          {/* TAB 4: FINANCIAMIENTO */}
          {activeTab === 'financing' && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 animate-fade-in">
              <div className="lg:col-span-7 space-y-6 rounded-[20px] border border-[#E5E5E5] bg-[#FAFAFA] p-6 sm:p-8">
                <div>
                  <h2 className="text-[20px] font-semibold text-[#080808]">
                    Simulador para {vehicle.brand} {vehicle.model}
                  </h2>
                  <p className="mt-1 text-[14px] text-[#737373]">
                    Ajusta el porcentaje de inicial y el plazo para calcular una cuota estimada.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between text-[13.5px]">
                    <span className="text-[#737373]">Inicial ({downPaymentPct}%)</span>
                    <span className="font-semibold text-[#080808]">
                      {formatPrice(downPaymentAmount)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="mt-2 w-full accent-[#080808] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[13.5px]">
                    <span className="text-[#737373]">Plazo</span>
                    <span className="font-semibold text-[#080808]">{months} meses</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {[24, 36, 48, 60].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonths(m)}
                        className={`rounded-[10px] py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                          months === m
                            ? 'bg-[#080808] text-white'
                            : 'border border-[#E5E5E5] bg-white text-[#080808] hover:border-[#080808]'
                        }`}
                      >
                        {m} m
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[13.5px]">
                    <span className="text-[#737373]">Tasa anual estimada</span>
                    <span className="font-semibold text-[#080808]">{annualRate.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={7}
                    max={16}
                    step={0.5}
                    value={annualRate}
                    onChange={(e) => setAnnualRate(Number(e.target.value))}
                    className="mt-2 w-full accent-[#080808] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-[20px] bg-[#080808] p-6 sm:p-8 text-white">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.16em] text-white/55">
                    Cuota mensual estimada
                  </p>
                  <p className="mt-2 text-[40px] font-semibold tabular-nums tracking-[-0.03em]">
                    {formatPrice(monthlyPayment)}
                  </p>
                  <dl className="mt-6 space-y-3 border-t border-white/12 pt-5 text-[14px]">
                    <div className="flex justify-between">
                      <dt className="text-white/60">Precio del vehículo</dt>
                      <dd className="font-medium">{formatPrice(vehicle.price)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/60">Inicial ({downPaymentPct}%)</dt>
                      <dd className="font-medium">{formatPrice(downPaymentAmount)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/60">Monto a financiar</dt>
                      <dd className="font-medium">{formatPrice(financedAmount)}</dd>
                    </div>
                  </dl>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hola, quiero solicitar pre-aprobación para el ${vehicle.brand} ${vehicle.model} ${vehicle.year} (${formatPrice(vehicle.price)}) con inicial de ${formatPrice(downPaymentAmount)} a ${months} meses.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-medium text-[#080808] hover:bg-[#EAEAEA] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Solicitar pre-aprobación</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* ================= FINAL CONTACT BANNER (Image 2 Right Bottom) ================= */}
        <section className="mt-16 sm:mt-20 relative overflow-hidden rounded-[22px] bg-[#080808] text-white">
          <img
            src="./images/banner-cta.jpg"
            alt="Detalle automotriz oscuro"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/92 via-[#080808]/70 to-[#080808]/45" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 px-7 py-10 sm:px-12 sm:py-12">
            <div>
              <h2 className="text-[24px] sm:text-[30px] font-light tracking-[-0.02em] text-white">
                ¿Te interesa este vehículo?
              </h2>
              <p className="mt-1.5 text-[14.5px] text-white/70">
                Contáctanos y recibe una cotización personalizada.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(whatsappQuoteMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[14px] font-medium text-[#080808] transition-colors hover:bg-[#EAEAEA]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Hablar por WhatsApp</span>
            </a>
          </div>
        </section>

        {/* ================= SIMILAR VEHICLES ================= */}
        {similarVehicles.length > 0 && (
          <section className="mt-16 sm:mt-20">
            <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-[#080808]">
              También podría interesarte
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similarVehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} variant="home" />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ================= FULLSCREEN LIGHTBOX ================= */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-hidden bg-[#080808]/95 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Galería en pantalla completa"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar pantalla completa"
            className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Anterior"
            className="absolute left-4 sm:left-8 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <ZoomableImage
            key={`${vehicle.id}-${activeImage}`}
            src={vehicle.gallery[activeImage]}
            alt={`${vehicle.brand} ${vehicle.model} imagen ${activeImage + 1}`}
          />

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente"
            className="absolute right-4 sm:right-8 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <p className="absolute bottom-6 text-[13px] text-white/70">
            {vehicle.brand} {vehicle.model} {vehicle.trim} · {activeImage + 1} / {totalImages}
          </p>
        </div>
      )}

      {/* ================= TEST DRIVE MODAL ================= */}
      {testDriveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Agendar prueba de manejo"
        >
          <div className="w-full max-w-md rounded-[22px] bg-white p-6 sm:p-7 shadow-editorial animate-fade-in">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[20px] font-semibold text-[#080808]">
                  Agendar prueba de manejo
                </h2>
                <p className="mt-1 text-[13.5px] text-[#737373]">
                  {vehicle.brand} {vehicle.model} {vehicle.trim} {vehicle.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTestDriveOpen(false)}
                aria-label="Cerrar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F0F0] text-[#080808] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {testDriveSubmitted ? (
              <div className="mt-6 rounded-[16px] bg-[#F8F8F8] p-6 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#080808] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-4 text-[16px] font-semibold text-[#080808]">
                  Solicitud registrada
                </p>
                <p className="mt-1.5 text-[13.5px] text-[#737373]">
                  Un asesor de 056 Auto Gallery confirmará tu cita en breve.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setTestDriveOpen(false)
                    setTestDriveSubmitted(false)
                  }}
                  className="mt-5 rounded-full bg-[#080808] px-6 py-2.5 text-[13.5px] font-medium text-white cursor-pointer"
                >
                  Entendido
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setTestDriveSubmitted(true)
                }}
                className="mt-5 space-y-4"
              >
                <div>
                  <label className="block text-[12px] font-medium text-[#737373] mb-1">
                    Nombre completo
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Tu nombre"
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#737373] mb-1">
                    Teléfono / WhatsApp
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+1 (809) 000-0000"
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1">
                      Fecha preferida
                    </label>
                    <input
                      required
                      type="date"
                      className="w-full rounded-[12px] border border-[#E5E5E5] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1">
                      Horario
                    </label>
                    <select className="w-full rounded-[12px] border border-[#E5E5E5] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#080808]">
                      <option>Mañana (9–12)</option>
                      <option>Tarde (2–6)</option>
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-2 w-full rounded-[12px] bg-[#080808] py-3 text-[14px] font-medium text-white hover:bg-[#222222] transition-colors cursor-pointer"
                >
                  Confirmar cita
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
