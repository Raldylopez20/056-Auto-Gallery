import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileCheck2, ShieldCheck, Truck } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { usePageTitle } from '../hooks/usePageTitle'
import { Footer } from '../components/Footer'
import { FadeUp } from '../components/FadeUp'

const PILLARS = [
  {
    icon: FileCheck2,
    title: 'Historial limpio verificado',
    description:
      'Auditamos el reporte de historial, mantenimiento y título de cada unidad antes de adquirirla en origen.',
  },
  {
    icon: ShieldCheck,
    title: 'Inspección multipunto',
    description:
      'Diagnóstico mecánico, electrónico y estructural completo previo a pasar a nuestra sala de exhibición.',
  },
  {
    icon: Truck,
    title: 'Importación a pedido',
    description:
      'Si buscas una configuración específica, la localizamos, inspeccionamos e importamos directamente para ti.',
  },
  {
    icon: CheckCircle2,
    title: 'Acompañamiento integral',
    description:
      'Desde la selección hasta traspaso, seguro y financiamiento bancario con comunicación transparente.',
  },
]

export function AboutPage() {
  usePageTitle('Nosotros')
  return (
    <div className="min-h-screen bg-white text-[#080808] flex flex-col">
      <Navbar />

      <section className="bg-[#080808] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <p className="text-[11px] font-medium tracking-[0.22em] text-white/55 uppercase">
            Nosotros
          </p>
          <h1 className="mt-3 max-w-3xl text-[36px] sm:text-[50px] font-light leading-[1.08] tracking-[-0.03em]">
            Elevamos el estándar de la importación automotriz con criterio y transparencia.
          </h1>
          <p className="mt-5 max-w-2xl text-[15.5px] font-light leading-relaxed text-white/70">
            En 056 Auto Gallery seleccionamos vehículos de alta gama y uso diario con un enfoque claro: cero sorpresas, historial documentado y una experiencia de compra a la altura de cada marca que representamos.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-20">
        {/* Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-[#EAEAEA] pb-14">
          {[
            ['100%', 'Unidades con historial verificado'],
            ['8+', 'Marcas líderes en catálogo'],
            ['24–48h', 'Gestión promedio de aprobación'],
            ['1 a 1', 'Atención directa y personalizada'],
          ].map(([stat, label], i) => (
            <FadeUp key={label} delay={i * 100}>
              <p className="text-[36px] sm:text-[42px] font-light tracking-[-0.03em] text-[#080808]">
                {stat}
              </p>
              <p className="mt-1.5 text-[14px] text-[#737373]">{label}</p>
            </FadeUp>
          ))}
        </div>

        {/* Pillars */}
        <div>
          <FadeUp>
            <h2 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.025em]">
              Nuestros pilares
            </h2>
          </FadeUp>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <FadeUp key={pillar.title} delay={i * 100}>
                  <div className="rounded-[18px] border border-[#E5E5E5] bg-[#FAFAFA] p-6 h-full">
                    <Icon className="h-5 w-5 text-[#080808]" strokeWidth={1.7} />
                    <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.015em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#737373]">
                      {pillar.description}
                    </p>
                  </div>
                </FadeUp>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-[22px] bg-[#080808] p-8 sm:p-12 text-white">
            <div>
              <h2 className="text-[26px] sm:text-[32px] font-light tracking-[-0.02em]">
                ¿Listo para conocer tu próximo vehículo?
              </h2>
              <p className="mt-2 text-[14.5px] text-white/70">
                Explora nuestras unidades disponibles o solicita una importación a medida.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/inventario"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-medium text-[#080808] hover:bg-[#EAEAEA] transition-colors"
              >
                <span>Ver inventario</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[14px] text-white hover:bg-white/10 transition-colors"
              >
                Contactar
              </Link>
            </div>
          </div>
        </FadeUp>
      </main>

      <Footer />
    </div>
  )
}
