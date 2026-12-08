import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Trash2 } from 'lucide-react'
import { usePageTitle } from '../hooks/usePageTitle'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { VehicleCard } from '../components/VehicleCard'
import { useFavorites } from '../context/FavoritesContext'
import { VEHICLES } from '../data/vehicles'

export function FavoritesPage() {
  usePageTitle('Favoritos')
  const { favorites, clearFavorites } = useFavorites()
  const savedVehicles = VEHICLES.filter((v) => favorites.includes(v.id))

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#080808] flex flex-col">
      <Navbar />

      <section className="bg-[#080808] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-white/55 uppercase">
              Selección personal
            </p>
            <h1 className="mt-2.5 text-[32px] sm:text-[42px] font-light tracking-[-0.03em]">
              Tus vehículos favoritos
            </h1>
          </div>
          {savedVehicles.length > 0 && (
            <button
              type="button"
              onClick={clearFavorites}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Vaciar lista</span>
            </button>
          )}
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        {savedVehicles.length === 0 ? (
          <div className="rounded-[20px] border border-[#E5E5E5] bg-white px-6 py-20 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F0F0] text-[#080808]">
              <Heart className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-[20px] font-semibold text-[#080808]">
              Aún no has guardado vehículos
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-[#737373]">
              Toca el icono de corazón en cualquier unidad del inventario para guardarla aquí y compararla después.
            </p>
            <Link
              to="/inventario"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#222222] transition-colors"
            >
              <span>Explorar inventario</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} variant="inventory" />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
