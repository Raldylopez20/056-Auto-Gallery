import { useEffect } from 'react'

const BRAND = '056 Auto Gallery'

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND}` : `${BRAND} — Importación de Vehículos Premium`
    return () => { document.title = `${BRAND} — Importación de Vehículos Premium` }
  }, [title])
}
