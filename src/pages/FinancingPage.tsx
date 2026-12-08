import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { useMemo, useState } from 'react'
import { usePageTitle } from '../hooks/usePageTitle'
import { Check, ChevronDown } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { FadeUp } from '../components/FadeUp'
import { VEHICLES } from '../data/vehicles'
import { buildWhatsAppUrl, formatPrice } from '../config/site'

const REQUIREMENTS = [
  'Cédula de identidad o pasaporte vigente',
  'Comprobante de ingresos o estados bancarios (últimos 3 meses)',
  'Inicial desde el 20% del valor del vehículo',
  'Aprobación bancaria ágil en 24 a 48 horas laborables',
]

export function FinancingPage() {
  usePageTitle('Financiamiento')
  const [selectedVehicleId, setSelectedVehicleId] = useState(VEHICLES[0].id)
  const [customPrice, setCustomPrice] = useState(VEHICLES[0].price)
  const [downPct, setDownPct] = useState(20)
  const [months, setMonths] = useState(60)
  const [rate, setRate] = useState(10.5)
  const [submitted, setSubmitted] = useState(false)

  const selectedVehicle = useMemo(
    () => VEHICLES.find((v) => v.id === selectedVehicleId),
    [selectedVehicleId],
  )

  const handleVehicleChange = (id: string) => {
    setSelectedVehicleId(id)
    const found = VEHICLES.find((v) => v.id === id)
    if (found) setCustomPrice(found.price)
  }

  const downAmount = Math.round((customPrice * downPct) / 100)
  const loanAmount = Math.max(0, customPrice - downAmount)
  const monthlyRate = rate / 100 / 12
  const monthlyPayment =
    monthlyRate === 0
      ? Math.round(loanAmount / months)
      : Math.round(
          (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
            (Math.pow(1 + monthlyRate, months) - 1),
        )

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#080808] flex flex-col">
      <Navbar />

      {/* Header */}
      <section className="bg-[#080808] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.22em] text-white/55 uppercase">
            Financiamiento
          </p>
          <h1 className="mt-3 max-w-2xl text-[34px] sm:text-[46px] font-light leading-[1.08] tracking-[-0.03em]">
            Planes flexibles con las principales entidades financieras.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-white/70">
            Calcula tu cuota estimada al instante y solicita pre-aprobación sin salir de casa.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Calculator Controls */}
          <FadeUp className="lg:col-span-7">
          <div className="rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em]">
              Simulador de cuotas
            </h2>

            <div>
              <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                Vehículo de referencia
              </label>
              <div className="relative">
                <select
                  value={selectedVehicleId}
                  onChange={(e) => handleVehicleChange(e.target.value)}
                  className="w-full appearance-none rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 pr-10 text-[14px] outline-none focus:border-[#080808]"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.brand} {v.model} {v.trim} {v.year} — {formatPrice(v.price)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[13.5px]">
                <span className="text-[#737373]">Valor del vehículo (US$)</span>
                <span className="font-semibold">{formatPrice(customPrice)}</span>
              </div>
              <input
                type="range"
                min={20000}
                max={180000}
                step={1000}
                value={customPrice}
                onChange={(e) => setCustomPrice(Number(e.target.value))}
                className="mt-2 w-full accent-[#080808] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[13.5px]">
                <span className="text-[#737373]">Inicial ({downPct}%)</span>
                <span className="font-semibold">{formatPrice(downAmount)}</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="mt-2 w-full accent-[#080808] cursor-pointer"
              />
            </div>

            <div>
              <span className="block text-[13.5px] text-[#737373] mb-2">
                Plazo de financiamiento
              </span>
              <div className="grid grid-cols-4 gap-2.5">
                {[24, 36, 48, 60].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`rounded-[12px] py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                      months === m
                        ? 'bg-[#080808] text-white'
                        : 'border border-[#E5E5E5] bg-white text-[#080808] hover:border-[#080808]'
                    }`}
                  >
                    {m} meses
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[13.5px]">
                <span className="text-[#737373]">Tasa anual referencial</span>
                <span className="font-semibold">{rate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={7}
                max={16}
                step={0.5}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2 w-full accent-[#080808] cursor-pointer"
              />
            </div>

            <div className="border-t border-[#EAEAEA] pt-5">
              <h3 className="text-[14px] font-semibold text-[#080808]">
                Requisitos básicos
              </h3>
              <ul className="mt-3 space-y-2">
                {REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-[13.5px] text-[#525252]">
                    <Check className="h-4 w-4 mt-0.5 shrink-0 text-[#080808]" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </FadeUp>

          {/* Summary & Pre-Approval Form */}
          <FadeUp delay={120} className="lg:col-span-5">
          <div className="space-y-6">
            <div className="rounded-[20px] bg-[#080808] p-6 sm:p-8 text-white">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/55">
                Cuota mensual estimada
              </p>
              <p className="mt-2 text-[42px] font-semibold tabular-nums tracking-[-0.03em]">
                {formatPrice(monthlyPayment)}
              </p>

              <dl className="mt-6 space-y-3 border-t border-white/12 pt-5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-white/60">Precio</dt>
                  <dd className="font-medium">{formatPrice(customPrice)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/60">Inicial ({downPct}%)</dt>
                  <dd className="font-medium">{formatPrice(downAmount)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/60">Monto financiado</dt>
                  <dd className="font-medium">{formatPrice(loanAmount)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/60">Plazo / Tasa</dt>
                  <dd className="font-medium">
                    {months} meses · {rate.toFixed(1)}%
                  </dd>
                </div>
              </dl>

              <a
                href={buildWhatsAppUrl(
                  `Hola, quiero cotizar financiamiento para ${selectedVehicle ? `${selectedVehicle.brand} ${selectedVehicle.model} ${selectedVehicle.year}` : `un vehículo de ${formatPrice(customPrice)}`} con inicial de ${formatPrice(downAmount)} a ${months} meses.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-medium text-[#080808] hover:bg-[#EAEAEA] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Enviar simulación por WhatsApp</span>
              </a>
            </div>

            <div className="rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-8">
              <h3 className="text-[18px] font-semibold">Solicitar evaluación</h3>
              {submitted ? (
                <div className="mt-4 rounded-[14px] bg-[#F8F8F8] p-5 text-[14px] text-[#525252]">
                  <p className="font-semibold text-[#080808]">Solicitud enviada</p>
                  <p className="mt-1">
                    Nuestro equipo financiero se comunicará contigo para completar la pre-aprobación.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="mt-4 space-y-3.5"
                >
                  <input
                    required
                    type="text"
                    placeholder="Nombre completo"
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Teléfono / WhatsApp"
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Correo electrónico"
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-2.5 text-[14px] outline-none focus:border-[#080808]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-[12px] bg-[#080808] py-3 text-[14px] font-medium text-white hover:bg-[#222222] transition-colors cursor-pointer"
                  >
                    Solicitar pre-aprobación
                  </button>
                </form>
              )}
            </div>
          </div>
          </FadeUp>
        </div>
      </main>

      <Footer />
    </div>
  )
}
