import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../hooks/usePageTitle'
import { ArrowLeft, Eye, EyeOff, LogIn } from 'lucide-react'

const HERO_IMAGE = './images/lexus-login.jpg'

export function LoginPage() {
  usePageTitle('Iniciar sesión')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex min-h-screen">

      {/* ── LEFT: Lexus photo panel ── */}
      <div className="relative hidden lg:flex lg:w-1/2 xl:w-3/5">
        <img
          src={HERO_IMAGE}
          alt="Lexus IS 250 F Sport"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

        {/* top brand */}
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-10">
          <Link to="/" className="flex flex-col leading-tight w-fit">
            <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/50">056</span>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-white">Auto Gallery</span>
          </Link>

          {/* bottom caption */}
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.25em] text-white/40">
              Vehículo destacado
            </p>
            <h2 className="text-4xl font-extralight tracking-tight text-white">Lexus IS 250</h2>
            <p className="mt-1.5 text-sm text-white/60">F Sport &middot; Edición XE30</p>
          </div>
        </div>
      </div>

      {/* ── RIGHT: form panel ── */}
      <div className="flex flex-1 flex-col items-center justify-center bg-[#F8F8F8] px-6 py-16">

        {/* mobile brand */}
        <Link to="/" className="mb-10 flex flex-col items-center leading-tight lg:hidden">
          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#737373]">056</span>
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#080808]">Auto Gallery</span>
        </Link>

        <section aria-labelledby="login-title" className="w-full max-w-sm">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#737373]">056 Auto Gallery</p>
          <h1 id="login-title" className="mt-2.5 text-[2rem] font-light tracking-tight text-[#080808]">
            Iniciar sesión
          </h1>
          <p id="login-notice" className="mt-2.5 text-sm leading-relaxed text-[#737373]">
            El acceso a tu cuenta estará disponible próximamente.
          </p>

          <form
            className="mt-8 space-y-4"
            aria-describedby="login-notice"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-[#080808]">
                Correo electrónico
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="username"
                required
                placeholder="tu@correo.com"
                className="w-full rounded-xl border border-[#DDDDDD] bg-white px-4 py-3 text-base text-[#080808] outline-none transition focus:border-[#080808] focus:ring-1 focus:ring-[#080808] placeholder:text-[#BBBBBB]"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-[#080808]">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  placeholder="Tu contraseña"
                  className="w-full rounded-xl border border-[#DDDDDD] bg-white py-3 pl-4 pr-12 text-base text-[#080808] outline-none transition focus:border-[#080808] focus:ring-1 focus:ring-[#080808] placeholder:text-[#BBBBBB]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-1 flex w-11 items-center justify-center rounded-lg text-[#AAAAAA] hover:text-[#080808] transition"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-[#080808] px-5 py-3.5 text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Iniciar sesión
              <LogIn className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <Link
            to="/"
            className="mt-7 flex items-center justify-center gap-1.5 text-sm text-[#AAAAAA] transition hover:text-[#080808]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Volver al inicio
          </Link>
        </section>
      </div>
    </div>
  )
}
