import { WhatsAppIcon } from './WhatsAppIcon'
import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function Footer() {
  return (
    <footer className="bg-[#080808] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-center text-center lg:items-start lg:text-left space-y-5">
            <Link to="/" className="inline-flex flex-col items-center text-center leading-none">
              <span className="text-[28px] font-bold tracking-[-0.04em] text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="mt-0.5 text-[9px] font-medium tracking-[0.34em] text-white/70 uppercase">
                {SITE_CONFIG.brandSubtitle}
              </span>
            </Link>
            <p className="max-w-sm text-[14px] leading-relaxed text-[#A3A3A3]">
              {SITE_CONFIG.tagline} Seleccionamos cada unidad con historial verificado e inspección técnica previa a su entrega.
            </p>
            <a
              href={buildWhatsAppUrl('Hola, me gustaría recibir asesoría sobre el inventario de 056 Auto Gallery.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] text-white transition-colors hover:bg-white hover:text-[#080808]"
            >
              <span>Hablar por WhatsApp</span>
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>

          {/* Navigation + Info — side by side on mobile, separate cols on desktop */}
          <div className="flex justify-center gap-12 lg:contents">

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-white/50 uppercase">
              Plataforma
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#A3A3A3]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/inventario" className="hover:text-white transition-colors">
                  Inventario
                </Link>
              </li>
              <li>
                <Link to="/financiamiento" className="hover:text-white transition-colors">
                  Financiamiento
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="hover:text-white transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/favoritos" className="hover:text-white transition-colors">
                  Favoritos
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-white/50 uppercase">
              Información y políticas
            </h3>
            <ul className="space-y-2.5 text-[14px] text-[#A3A3A3]">
              {[
                { to: '/privacidad', label: 'Privacidad' },
                { to: '/terminos', label: 'Términos de uso' },
                { to: '/financiamiento', label: 'Información de financiamiento' },
                { to: '/contacto', label: 'Consultar garantías' },
                { to: '/contacto', label: 'Atención al cliente' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          </div>{/* end mobile flex wrapper */}

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4 flex flex-col items-center lg:items-start">
            <h3 className="text-[12px] font-medium tracking-[0.14em] text-white/50 uppercase">
              Contacto
            </h3>
            <ul className="space-y-3 text-[14px] text-[#A3A3A3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-white/60" />
                <span>{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-white/60" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white/60" />
                <span>{SITE_CONFIG.email}</span>
              </li>
            </ul>
            <p className="text-[12.5px] text-white/45 pt-1">{SITE_CONFIG.hours}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-center text-[13px] text-white/45">
          <p>© {SITE_CONFIG.fullBrand}. Todos los derechos reservados. 2026</p>
          <p>
            Developed by{' '}
            <a
              href="https://raldylopez20.github.io/Landing-page-personal-de-servicios/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:underline"
            >
              Ing. Raldy López
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
