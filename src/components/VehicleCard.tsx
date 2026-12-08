import { Link } from 'react-router-dom'
import { ArrowRight, Cog, Compass, Gauge, Heart } from 'lucide-react'
import { formatPrice } from '../config/site'
import { useFavorites } from '../context/FavoritesContext'
import type { Vehicle } from '../types/vehicle'

interface VehicleCardProps {
  vehicle: Vehicle
  variant?: 'home' | 'inventory'
  viewMode?: 'grid' | 'list'
}

export function VehicleCard({
  vehicle,
  variant = 'inventory',
  viewMode = 'grid',
}: VehicleCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const liked = isFavorite(vehicle.id)

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(vehicle.id)
  }

  // Variant HOME — exact match to Image 1 (clean photo + compact row below)
  if (variant === 'home') {
    return (
      <article className="group flex flex-col">
        <Link
          to={`/vehiculo/${vehicle.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#121212]"
        >
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model} ${vehicle.trim} ${vehicle.year}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <button
            type="button"
            onClick={handleFavorite}
            aria-label={liked ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className="vehicle-favorite"
            aria-pressed={liked}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.8}
              fill={liked ? 'currentColor' : 'none'}
            />
          </button>
        </Link>

        <Link
          to={`/vehiculo/${vehicle.slug}`}
          className="mt-3.5 flex items-start justify-between gap-3 px-0.5"
        >
          <div className="min-w-0">
            <h3 className="truncate text-[16px] font-semibold tracking-[-0.015em] text-[#080808] group-hover:opacity-75 transition-opacity">
              {vehicle.brand} {vehicle.model}
            </h3>
            <p className="mt-0.5 text-[13.5px] text-[#737373]">
              {vehicle.trim} {vehicle.year}
            </p>
          </div>
          <span className="shrink-0 text-[16px] font-semibold tabular-nums tracking-[-0.01em] text-[#080808]">
            {formatPrice(vehicle.price)}
          </span>
        </Link>
      </article>
    )
  }

  // Variant INVENTORY — List Mode
  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col sm:flex-row overflow-hidden rounded-[18px] border border-[#E5E5E5] bg-white transition-all duration-200 hover:border-[#080808]/25 shadow-card">
        <Link
          to={`/vehiculo/${vehicle.slug}`}
          className="relative aspect-[16/10] sm:aspect-auto sm:w-[320px] shrink-0 overflow-hidden bg-[#121212]"
        >
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <button
            type="button"
            onClick={handleFavorite}
            aria-label={liked ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            className="vehicle-favorite"
            aria-pressed={liked}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.8}
              fill={liked ? 'currentColor' : 'none'}
            />
          </button>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#737373]">
                {vehicle.type} · {vehicle.year}
              </p>
              <Link to={`/vehiculo/${vehicle.slug}`}>
                <h3 className="mt-1 text-[19px] font-semibold tracking-[-0.02em] text-[#080808] hover:opacity-75 transition-opacity">
                  {vehicle.brand} {vehicle.model}{' '}
                  <span className="font-normal text-[#737373]">{vehicle.trim}</span>
                </h3>
              </Link>
              <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#737373]">
                {vehicle.description}
              </p>
            </div>
            <p className="text-[20px] font-semibold tabular-nums tracking-[-0.02em] text-[#080808] shrink-0">
              {formatPrice(vehicle.price)}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F0F0] pt-4">
            <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#525252]">
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-[#737373]" />
                {vehicle.specs.horsepower}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Cog className="h-3.5 w-3.5 text-[#737373]" />
                {vehicle.specs.transmissionShort}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#737373]" />
                {vehicle.specs.drivetrainShort}
              </span>
            </div>

            <Link
              to={`/vehiculo/${vehicle.slug}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#080808] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              <span>Ver detalles</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    )
  }

  // Variant INVENTORY — Grid Mode (exact match to Image 2 left)
  return (
    <article className="group flex flex-col overflow-hidden rounded-[18px] border border-[#E5E5E5] bg-white transition-all duration-200 hover:border-[#080808]/25 shadow-card">
      <Link
        to={`/vehiculo/${vehicle.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#121212]"
      >
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model} ${vehicle.trim} ${vehicle.year}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <button
          type="button"
          onClick={handleFavorite}
          aria-label={liked ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className="vehicle-favorite"
            aria-pressed={liked}
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.8}
            fill={liked ? 'currentColor' : 'none'}
          />
        </button>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div>
          <Link to={`/vehiculo/${vehicle.slug}`}>
            <h3 className="text-[17px] font-semibold tracking-[-0.015em] text-[#080808] group-hover:opacity-75 transition-opacity">
              {vehicle.brand} {vehicle.model}
            </h3>
          </Link>
          <p className="mt-0.5 text-[13.5px] text-[#737373]">
            {vehicle.trim} {vehicle.year}
          </p>
          <p className="mt-2.5 text-[19px] font-semibold tabular-nums tracking-[-0.02em] text-[#080808]">
            {formatPrice(vehicle.price)}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0F0F0] pt-3.5 text-[12.5px] text-[#525252]">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-[#737373]" strokeWidth={1.7} />
            {vehicle.specs.horsepower}
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <Cog className="h-3.5 w-3.5 shrink-0 text-[#737373]" strokeWidth={1.7} />
            {vehicle.specs.transmissionShort}
          </span>
          <span className="inline-flex items-center gap-1.5 truncate">
            <Compass className="h-3.5 w-3.5 shrink-0 text-[#737373]" strokeWidth={1.7} />
            {vehicle.specs.drivetrainShort}
          </span>
        </div>

        <Link
          to={`/vehiculo/${vehicle.slug}`}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#080808] px-4 py-2.5 text-[13.5px] font-medium text-white transition-all duration-200 hover:bg-[#1E1E1E] active:scale-[0.99]"
        >
          <span>Ver detalles</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}
