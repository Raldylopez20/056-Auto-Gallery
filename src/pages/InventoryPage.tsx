import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ChevronDown,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { FadeUp } from '../components/FadeUp'
import { VehicleCard } from '../components/VehicleCard'
import { BRANDS, VEHICLES } from '../data/vehicles'
import type { VehicleType } from '../types/vehicle'
import { usePageTitle } from '../hooks/usePageTitle'

const VEHICLE_TYPES: VehicleType[] = ['SUV', 'Sedán', 'Pickup', 'Hatchback']
const PAGE_SIZE = 12

type SortOption = 'recent' | 'price-asc' | 'price-desc' | 'brand'

export function InventoryPage() {
  usePageTitle('Inventario')
  const [searchParams, setSearchParams] = useSearchParams()
  const searchInputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [brand, setBrand] = useState(searchParams.get('marca') ?? '')
  const [model, setModel] = useState(searchParams.get('modelo') ?? '')
  const [year, setYear] = useState(searchParams.get('anio') ?? '')
  const [priceRange, setPriceRange] = useState(searchParams.get('precio') ?? '')
  const [type, setType] = useState(searchParams.get('tipo') ?? '')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [visibleCount, setVisibleCount] = useState(() => {
    const saved = sessionStorage.getItem('inv_visible')
    return saved ? parseInt(saved, 10) : PAGE_SIZE
  })
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [isFiltering, setIsFiltering] = useState(false)

  useEffect(() => {
    sessionStorage.setItem('inv_visible', String(visibleCount))
  }, [visibleCount])

  // Focus search input when triggered from navbar search button
  useEffect(() => {
    if (searchParams.get('focus') === 'search') {
      searchInputRef.current?.focus()
    }
  }, [searchParams])

  // Sync URL query params if user navigates from footer/home brand links
  useEffect(() => {
    setBrand(searchParams.get('marca') ?? '')
    setModel(searchParams.get('modelo') ?? '')
    setYear(searchParams.get('anio') ?? '')
    setPriceRange(searchParams.get('precio') ?? '')
    setType(searchParams.get('tipo') ?? '')
    setQuery(searchParams.get('q') ?? '')
  }, [searchParams])

  const availableModels = useMemo(() => {
    const base = brand ? VEHICLES.filter((v) => v.brand === brand) : VEHICLES
    return Array.from(new Set(base.map((v) => v.model))).sort()
  }, [brand])

  const availableYears = useMemo(() => {
    return Array.from(new Set(VEHICLES.map((v) => v.year))).sort((a, b) => b - a)
  }, [])

  const triggerFilterFeedback = () => {
    setIsFiltering(true)
    setVisibleCount(PAGE_SIZE)
    window.setTimeout(() => setIsFiltering(false), 160)
  }

  const updateFilter = (
    setter: (val: string) => void,
    paramKey: string,
    value: string,
  ) => {
    setter(value)
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(paramKey, value)
    } else {
      next.delete(paramKey)
    }
    if (paramKey === 'marca') {
      setModel('')
      next.delete('modelo')
    }
    setSearchParams(next, { replace: true })
    triggerFilterFeedback()
  }

  const clearFilters = () => {
    setQuery('')
    setBrand('')
    setModel('')
    setYear('')
    setPriceRange('')
    setType('')
    setSearchParams({}, { replace: true })
    triggerFilterFeedback()
  }

  const activeFiltersCount = [query.trim(), brand, model, year, priceRange, type].filter(
    Boolean,
  ).length

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = VEHICLES.filter((v) => {
      if (brand && v.brand !== brand) return false
      if (model && v.model !== model) return false
      if (year && String(v.year) !== year) return false
      if (type && v.type !== type) return false
      if (priceRange) {
        const [minStr, maxStr] = priceRange.split('-')
        const min = Number(minStr)
        const max = Number(maxStr)
        if (v.price < min || v.price > max) return false
      }
      if (q) {
        const haystack =
          `${v.brand} ${v.model} ${v.trim} ${v.year} ${v.type} ${v.specs.fuel} ${v.specs.drivetrain} ${v.generalInfo.exteriorColor}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'brand') return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`)
      return b.year - a.year
    })
  }, [brand, model, year, type, priceRange, query, sortBy])

  const displayedVehicles = filteredVehicles.slice(0, visibleCount)

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#080808] flex flex-col">
      <Navbar />

      {/* ================= CINEMATIC INVENTORY BANNER (Image 2 Left) ================= */}
      <section className="relative bg-[#080808] text-white overflow-hidden">
        <div className="relative mx-auto max-w-[1440px] min-h-[240px] sm:min-h-[290px] flex items-center px-5 sm:px-8 lg:px-12 py-12">
          <div className="absolute inset-0">
            <img
              src="./images/banner-inventory.jpg"
              alt="Detalle de vehículo de lujo en estudio oscuro"
              className="h-full w-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-transparent" />
          </div>

          <div className="relative z-10 max-w-lg animate-fade-in">
            <p className="text-[11px] font-medium tracking-[0.22em] text-white/60 uppercase">
              Inventario
            </p>
            <h1 className="mt-2.5 text-[34px] sm:text-[44px] font-light leading-[1.08] tracking-[-0.03em] text-white">
              Vehículos disponibles
            </h1>
            <p className="mt-3.5 text-[14.5px] font-light leading-relaxed text-white/70">
              Encuentra el vehículo ideal para ti. Un inventario seleccionado con calidad, historial y respaldo.
            </p>
          </div>
        </div>
      </section>

      {/* ================= HORIZONTAL FILTER BAR ================= */}
      <section className="bg-white border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px] max-w-[340px]">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => {
                  const val = e.target.value
                  setQuery(val)
                  const next = new URLSearchParams(searchParams)
                  if (val.trim()) next.set('q', val.trim())
                  else next.delete('q')
                  setSearchParams(next, { replace: true })
                }}
                placeholder="Buscar vehículo..."
                aria-label="Buscar vehículo"
                className="w-full rounded-full border border-[#E5E5E5] bg-[#F8F8F8] py-2.5 pl-10 pr-4 text-[13.5px] text-[#080808] placeholder:text-[#8A8A8A] outline-none transition-colors focus:border-[#080808] focus:bg-white"
              />
            </div>

            {/* Desktop Filter Dropdowns */}
            <div className="hidden lg:flex items-center gap-2.5 flex-wrap">
              {/* Marca */}
              <div className="relative">
                <select
                  aria-label="Filtrar por marca"
                  value={brand}
                  onChange={(e) => updateFilter(setBrand, 'marca', e.target.value)}
                  className="appearance-none rounded-full border border-[#E5E5E5] bg-white py-2 pl-4 pr-9 text-[13.5px] text-[#080808] outline-none transition-colors hover:border-[#080808]/40 focus:border-[#080808] cursor-pointer"
                >
                  <option value="">Marca</option>
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]" />
              </div>

              {/* Modelo */}
              <div className="relative">
                <select
                  aria-label="Filtrar por modelo"
                  value={model}
                  onChange={(e) => updateFilter(setModel, 'modelo', e.target.value)}
                  className="appearance-none rounded-full border border-[#E5E5E5] bg-white py-2 pl-4 pr-9 text-[13.5px] text-[#080808] outline-none transition-colors hover:border-[#080808]/40 focus:border-[#080808] cursor-pointer"
                >
                  <option value="">Modelo</option>
                  {availableModels.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]" />
              </div>

              {/* Año */}
              <div className="relative">
                <select
                  aria-label="Filtrar por año"
                  value={year}
                  onChange={(e) => updateFilter(setYear, 'anio', e.target.value)}
                  className="appearance-none rounded-full border border-[#E5E5E5] bg-white py-2 pl-4 pr-9 text-[13.5px] text-[#080808] outline-none transition-colors hover:border-[#080808]/40 focus:border-[#080808] cursor-pointer"
                >
                  <option value="">Año</option>
                  {availableYears.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]" />
              </div>

              {/* Precio */}
              <div className="relative">
                <select
                  aria-label="Filtrar por precio"
                  value={priceRange}
                  onChange={(e) => updateFilter(setPriceRange, 'precio', e.target.value)}
                  className="appearance-none rounded-full border border-[#E5E5E5] bg-white py-2 pl-4 pr-9 text-[13.5px] text-[#080808] outline-none transition-colors hover:border-[#080808]/40 focus:border-[#080808] cursor-pointer"
                >
                  <option value="">Precio</option>
                  <option value="0-35000">Hasta US$35,000</option>
                  <option value="35000-55000">US$35,000 – US$55,000</option>
                  <option value="55000-85000">US$55,000 – US$85,000</option>
                  <option value="85000-999999">Más de US$85,000</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]" />
              </div>

              {/* Tipo */}
              <div className="relative">
                <select
                  aria-label="Filtrar por tipo"
                  value={type}
                  onChange={(e) => updateFilter(setType, 'tipo', e.target.value)}
                  className="appearance-none rounded-full border border-[#E5E5E5] bg-white py-2 pl-4 pr-9 text-[13.5px] text-[#080808] outline-none transition-colors hover:border-[#080808]/40 focus:border-[#080808] cursor-pointer"
                >
                  <option value="">Tipo</option>
                  {VEHICLE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#737373]" />
              </div>

              <button
                type="button"
                onClick={clearFilters}
                disabled={activeFiltersCount === 0}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium text-[#525252] transition-colors hover:text-[#080808] disabled:opacity-40 cursor-pointer disabled:cursor-default"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Limpiar filtros</span>
              </button>
            </div>

            {/* Mobile Filter Trigger */}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#080808] cursor-pointer"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filtros</span>
              {activeFiltersCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#080808] px-1.5 text-[11px] text-white">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ================= RESULTS TOOLBAR & GRID ================= */}
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6">
          <p className="text-[14.5px] text-[#525252]">
            <span className="font-semibold text-[#080808]">
              {filteredVehicles.length}
            </span>{' '}
            {filteredVehicles.length === 1
              ? 'vehículo disponible'
              : 'vehículos disponibles'}
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-[13.5px] text-[#737373]">
              <span>Ordenar por:</span>
              <div className="relative">
                <select
                  aria-label="Ordenar vehículos"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-transparent pr-6 font-medium text-[#080808] outline-none cursor-pointer"
                >
                  <option value="recent">Más recientes</option>
                  <option value="price-asc">Menor precio</option>
                  <option value="price-desc">Mayor precio</option>
                  <option value="brand">Marca (A–Z)</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#080808]" />
              </div>
            </div>

            <div className="hidden sm:flex items-center rounded-[10px] border border-[#E5E5E5] bg-white p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Vista en cuadrícula"
                className={`rounded-[7px] p-1.5 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#080808] text-white'
                    : 'text-[#737373] hover:text-[#080808]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="Vista en lista"
                className={`rounded-[7px] p-1.5 transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#080808] text-white'
                    : 'text-[#737373] hover:text-[#080808]'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Skeleton State while Filtering */}
        {isFiltering ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[18px] border border-[#E5E5E5] bg-white p-4 animate-pulse"
              >
                <div className="aspect-[16/10] w-full rounded-[12px] bg-[#ECECEC]" />
                <div className="mt-4 h-5 w-2/3 rounded bg-[#ECECEC]" />
                <div className="mt-2 h-4 w-1/3 rounded bg-[#F0F0F0]" />
                <div className="mt-4 h-10 w-full rounded-[12px] bg-[#ECECEC]" />
              </div>
            ))}
          </div>
        ) : filteredVehicles.length === 0 ? (
          /* Empty State */
          <div className="rounded-[20px] border border-[#E5E5E5] bg-white px-6 py-16 text-center">
            <p className="text-[18px] font-semibold text-[#080808]">
              No encontramos vehículos con esos filtros
            </p>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#737373]">
              Prueba ampliando el rango de precio, seleccionando otro año o limpiando los filtros actuales.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-[13.5px] font-medium text-white hover:bg-[#222222] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Restablecer filtros</span>
            </button>
          </div>
        ) : (
          <>
            <div
              className={
                viewMode === 'list'
                  ? 'flex flex-col gap-5'
                  : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
              }
            >
              {displayedVehicles.map((vehicle, i) => (
                <FadeUp key={vehicle.id} delay={Math.min(i, 5) * 80}>
                  <VehicleCard
                    vehicle={vehicle}
                    variant="inventory"
                    viewMode={viewMode}
                  />
                </FadeUp>
              ))}
            </div>

            {/* Progressive Load More */}
            {visibleCount < filteredVehicles.length && (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-[13px] text-[#737373]">
                  Mostrando {displayedVehicles.length} de {filteredVehicles.length} vehículos
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="rounded-full border border-[#080808] bg-white px-7 py-3 text-[14px] font-medium text-[#080808] transition-colors hover:bg-[#080808] hover:text-white cursor-pointer"
                >
                  Cargar más vehículos
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* ================= MOBILE FILTER BOTTOM SHEET ================= */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Filtros de inventario"
        >
          <div className="w-full max-h-[85vh] overflow-y-auto rounded-t-[24px] bg-white p-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
              <h2 className="text-[17px] font-semibold text-[#080808]">Filtros</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Cerrar filtros"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F0F0] text-[#080808] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                  Marca
                </label>
                <select
                  value={brand}
                  onChange={(e) => updateFilter(setBrand, 'marca', e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 text-[14px]"
                >
                  <option value="">Todas</option>
                  {BRANDS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                  Modelo
                </label>
                <select
                  value={model}
                  onChange={(e) => updateFilter(setModel, 'modelo', e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 text-[14px]"
                >
                  <option value="">Todos</option>
                  {availableModels.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                    Año
                  </label>
                  <select
                    value={year}
                    onChange={(e) => updateFilter(setYear, 'anio', e.target.value)}
                    className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-3.5 py-3 text-[14px]"
                  >
                    <option value="">Cualquiera</option>
                    {availableYears.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                    Tipo
                  </label>
                  <select
                    value={type}
                    onChange={(e) => updateFilter(setType, 'tipo', e.target.value)}
                    className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-3.5 py-3 text-[14px]"
                  >
                    <option value="">Todos</option>
                    {VEHICLE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                  Rango de precio
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => updateFilter(setPriceRange, 'precio', e.target.value)}
                  className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 text-[14px]"
                >
                  <option value="">Cualquier rango</option>
                  <option value="0-35000">Hasta US$35,000</option>
                  <option value="35000-55000">US$35,000 – US$55,000</option>
                  <option value="55000-85000">US$55,000 – US$85,000</option>
                  <option value="85000-999999">Más de US$85,000</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#EAEAEA]">
              <button
                type="button"
                onClick={clearFilters}
                className="flex-1 rounded-[12px] border border-[#E5E5E5] py-3 text-[14px] font-medium text-[#080808] cursor-pointer"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-[12px] bg-[#080808] py-3 text-[14px] font-medium text-white cursor-pointer"
              >
                Ver {filteredVehicles.length} resultados
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
