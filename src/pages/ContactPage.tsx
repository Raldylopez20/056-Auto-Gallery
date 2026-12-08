import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { useState } from 'react'
import { usePageTitle } from '../hooks/usePageTitle'
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { FadeUp } from '../components/FadeUp'
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/site'

export function ContactPage() {
  usePageTitle('Contacto')
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#080808] flex flex-col">
      <Navbar />

      <section className="bg-[#080808] text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.22em] text-white/55 uppercase">
            Contacto y cotización
          </p>
          <h1 className="mt-3 text-[34px] sm:text-[46px] font-light leading-[1.08] tracking-[-0.03em]">
            Hablemos sobre tu próximo vehículo.
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-white/70">
            Solicita una cotización personalizada, agenda una visita a nuestro showroom o consulta disponibilidad de importación directa.
          </p>
        </div>
      </section>

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <FadeUp className="lg:col-span-5">
          <div className="space-y-6">
            <div className="rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-8 space-y-6">
              <h2 className="text-[20px] font-semibold">Canales directos</h2>

              <div className="space-y-4 text-[14.5px]">
                <div className="flex items-start gap-3.5">
                  <Phone className="h-4 w-4 mt-1 text-[#080808]" />
                  <div>
                    <p className="text-[12px] text-[#737373]">Teléfono / WhatsApp</p>
                    <p className="font-medium text-[#080808]">{SITE_CONFIG.phoneDisplay}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 mt-1 text-[#080808]" />
                  <div>
                    <p className="text-[12px] text-[#737373]">Correo electrónico</p>
                    <p className="font-medium text-[#080808]">{SITE_CONFIG.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 mt-1 text-[#080808]" />
                  <div>
                    <p className="text-[12px] text-[#737373]">Ubicación</p>
                    <p className="font-medium text-[#080808]">{SITE_CONFIG.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="h-4 w-4 mt-1 text-[#080808]" />
                  <div>
                    <p className="text-[12px] text-[#737373]">Horario</p>
                    <p className="font-medium text-[#080808]">{SITE_CONFIG.hours}</p>
                  </div>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl('Hola, quiero solicitar una cotización en 056 Auto Gallery.')}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#080808] px-5 py-3.5 text-[14px] font-medium text-white hover:bg-[#222222] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>
          </FadeUp>

          {/* Quote Form */}
          <FadeUp delay={120} className="lg:col-span-7">
          <div className="rounded-[20px] border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <h2 className="text-[20px] font-semibold">Solicitar cotización</h2>
            <p className="mt-1 text-[14px] text-[#737373]">
              Completa el formulario y un asesor responderá en menos de 2 horas laborables.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-[16px] bg-[#F8F8F8] p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#080808] text-white">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-4 text-[18px] font-semibold">Mensaje enviado</p>
                <p className="mt-1.5 text-[14px] text-[#737373]">
                  Gracias por escribir a 056 Auto Gallery. Nos pondremos en contacto muy pronto.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-[#080808] px-6 py-2.5 text-[13.5px] font-medium text-[#080808] cursor-pointer"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="mt-6 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Ej. Carlos Méndez"
                      className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-3 text-[14px] outline-none focus:border-[#080808]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                      Teléfono / WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="+1 (809) 000-0000"
                      className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-3 text-[14px] outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="nombre@correo.com"
                      className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-3 text-[14px] outline-none focus:border-[#080808]"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                      Motivo de consulta
                    </label>
                    <select className="w-full rounded-[12px] border border-[#E5E5E5] bg-white px-4 py-3 text-[14px] outline-none focus:border-[#080808]">
                      <option>Cotizar vehículo en inventario</option>
                      <option>Importación bajo pedido</option>
                      <option>Financiamiento</option>
                      <option>Prueba de manejo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#737373] mb-1.5">
                    Mensaje
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Indícanos el modelo, año o presupuesto que tienes en mente..."
                    className="w-full rounded-[12px] border border-[#E5E5E5] px-4 py-3 text-[14px] outline-none focus:border-[#080808]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[#080808] px-8 py-3.5 text-[14px] font-medium text-white hover:bg-[#222222] transition-colors cursor-pointer"
                >
                  Enviar solicitud
                </button>
              </form>
            )}
          </div>
          </FadeUp>
        </div>
      </main>

      {/* Map Section */}
      <section className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="rounded-[20px] overflow-hidden border border-[#E5E5E5]">
          <iframe
            title="Ubicación 056 Auto Gallery"
            src="https://maps.google.com/maps?q=Av.+Winston+Churchill,+Piantini,+Santo+Domingo,+Dominican+Republic&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="360"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="mt-3 text-[12px] text-[#A3A3A3] text-center">
          Av. Winston Churchill 1099, Piantini, Santo Domingo, D.N. · <a href="https://maps.google.com/?q=Av.+Winston+Churchill,+Piantini,+Santo+Domingo" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-[#080808] transition-colors">Ver en Google Maps</a>
        </p>
      </section>

      <Footer />
    </div>
  )
}
