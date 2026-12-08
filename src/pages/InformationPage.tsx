import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { usePageTitle } from '../hooks/usePageTitle'

const CONTENT = {
  privacidad: {
    title: 'Privacidad',
    intro: 'Información sobre las funciones de este sitio y los servicios externos que puedes utilizar al navegar.',
    sections: [
      { title: 'Tus favoritos', text: 'La selección de vehículos favoritos se guarda en este navegador para que puedas consultarla al regresar. Puedes eliminar vehículos desde Favoritos o borrar los datos del sitio en la configuración de tu navegador.' },
      { title: 'Servicios externos', text: 'El sitio carga tipografías de Google Fonts. Al usar los enlaces de WhatsApp o visitar sitios externos, se aplican las políticas de privacidad de esos servicios.' },
      { title: 'Consultas sobre tus datos', text: 'Para consultar cómo se tratará la información que compartas durante una cotización o una compra, comunícate con 056 Auto Gallery antes de enviar documentos personales.' },
    ],
  },
  terminos: {
    title: 'Términos de uso',
    intro: 'Información para utilizar el catálogo de 056 Auto Gallery y preparar tu consulta sobre un vehículo.',
    sections: [
      { title: 'Consulta del catálogo', text: 'Puedes explorar vehículos, filtrar el inventario y guardar favoritos. Guardar un vehículo en favoritos no constituye una reserva ni una compra.' },
      { title: 'Antes de comprar', text: 'Confirma con un asesor la disponibilidad, el precio final, el equipamiento y el estado del vehículo que te interesa. Solicita por escrito los detalles de la operación antes de realizar un pago.' },
      { title: 'Financiamiento y garantías', text: 'Consulta las condiciones específicas de financiamiento y la cobertura de garantía correspondiente a cada vehículo. Esta página no establece tasas, plazos, coberturas ni condiciones de venta.' },
    ],
  },
} as const

export function InformationPage({ kind }: { kind: keyof typeof CONTENT }) {
  const content = CONTENT[kind]
  usePageTitle(content.title)
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F8] text-[#080808]">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-[#737373]">056 Auto Gallery</p>
        <h1 className="mt-3 text-4xl font-light tracking-tight">{content.title}</h1>
        <p className="mt-5 leading-relaxed text-[#737373]">{content.intro}</p>
        <div className="mt-10 space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-2 leading-relaxed text-[#525252]">{section.text}</p>
            </section>
          ))}
        </div>
        <Link to="/contacto" className="mt-10 inline-flex rounded-full bg-[#080808] px-6 py-3 text-sm text-white hover:bg-[#333333]">Contactar con un asesor</Link>
      </main>
      <Footer />
    </div>
  )
}
