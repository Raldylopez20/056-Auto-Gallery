export const SITE_CONFIG = {
  brandName: '056',
  brandSubtitle: 'AUTO GALLERY',
  fullBrand: '056 Auto Gallery',
  tagline: 'Importación directa de vehículos seleccionados con respaldo y transparencia.',
  whatsappNumber: '18095550192', // Edita aquí tu número real en formato internacional sin +
  phoneDisplay: '+1 (809) 555-0192',
  email: 'ventas@rlopezautoimport.com',
  location: 'Av. Winston Churchill 1099, Piantini, Santo Domingo',
  hours: 'Lunes a Sábado · 9:00 AM – 6:30 PM',
  instagram: '@rlopezautoimport',
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function formatPrice(price: number): string {
  return `US$${price.toLocaleString('en-US')}`
}
