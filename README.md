# 056 Auto Gallery

Plataforma web frontend de importación de vehículos con dirección editorial monocromática, navegación Liquid Glass, catálogo interactivo de 24 vehículos y simulador de financiamiento.

## Visualizar proyecto

[Ver proyecto en vivo](https://raldylopez20.github.io/056-Auto-Gallery/) — https://raldylopez20.github.io/056-Auto-Gallery/

## Stack

- **React 19 + TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router (HashRouter)** — 100% compatible con GitHub Pages sin errores 404
- **Lucide Icons**

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

## Publicar en GitHub Pages

1. Sube este repositorio a GitHub en la rama `main`.
2. Ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. El workflow incluido en `.github/workflows/deploy.yml` compilará y publicará el sitio automáticamente en cada push.

## Personalización rápida

Edita los datos de contacto, WhatsApp, dirección y horarios en [`src/config/site.ts`](src/config/site.ts) y el inventario en [`src/data/vehicles.ts`](src/data/vehicles.ts).
