import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface ComboOption {
  label: string
  value: string
}

interface ComboboxProps {
  id: string
  options: (string | ComboOption)[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  emptyLabel?: string
  dynamicOption?: (query: string) => ComboOption | null
}

function toOption(o: string | ComboOption): ComboOption {
  return typeof o === 'string' ? { label: o, value: o } : o
}

export function Combobox({
  id,
  options,
  value,
  onChange,
  placeholder = 'Escribir...',
  emptyLabel = 'Todos',
  dynamicOption,
}: ComboboxProps) {
  const normalized = options.map(toOption)
  const labelFor = (v: string) => normalized.find((o) => o.value === v)?.label ?? v

  const [query, setQuery] = useState(labelFor(value))
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setQuery(labelFor(value))
  }, [value])  // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        const exact = normalized.find(
          (o) => o.label.toLowerCase() === query.toLowerCase()
        )
        if (!exact) setQuery(value ? labelFor(value) : '')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [normalized, query, value])  // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = query
    ? normalized.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : normalized

  const dynOpt = dynamicOption && query ? dynamicOption(query) : null
  const showDyn = !!dynOpt && !normalized.some((o) => o.value === dynOpt.value)

  const select = (opt: ComboOption) => {
    onChange(opt.value)
    setQuery(opt.label)
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative">
      <input
        id={id}
        type="text"
        value={query}
        autoComplete="off"
        placeholder={placeholder}
        onChange={(e) => {
          setQuery(e.target.value)
          setOpen(true)
          if (!e.target.value) onChange('')
        }}
        onFocus={() => setOpen(true)}
        className="w-full appearance-none rounded-[12px] border border-white/20 bg-white/10 px-4 py-3 pr-10 text-[14px] text-white placeholder:text-white/50 outline-none transition-colors focus:border-white/60 focus:ring-2 focus:ring-white/20"
      />
      <ChevronDown
        className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/70 transition-transform duration-200 ${
          open ? 'rotate-180' : ''
        }`}
      />

      {open && (
        <ul className="no-scrollbar absolute z-50 mt-1.5 max-h-52 w-full overflow-auto rounded-[14px] border border-white/15 bg-[#1c1c1c] py-1 shadow-2xl">
          <li
            onMouseDown={() => { onChange(''); setQuery(''); setOpen(false) }}
            className="cursor-pointer px-4 py-2.5 text-[13px] text-white/50 hover:bg-white/10 hover:text-white/80 transition-colors"
          >
            {emptyLabel}
          </li>

          {showDyn && (
            <li
              onMouseDown={() => select(dynOpt!)}
              className="cursor-pointer border-b border-white/10 px-4 py-2.5 text-[14px] text-white hover:bg-white/10 transition-colors"
            >
              {dynOpt!.label}
            </li>
          )}

          {filtered.length > 0 ? (
            filtered.map((opt) => (
              <li
                key={opt.value}
                onMouseDown={() => select(opt)}
                className={`cursor-pointer px-4 py-2.5 text-[14px] transition-colors hover:bg-white/10 ${
                  opt.value === value ? 'font-medium text-white' : 'text-white/85'
                }`}
              >
                {opt.label}
              </li>
            ))
          ) : !showDyn ? (
            <li className="px-4 py-2.5 text-[13px] text-white/35">Sin resultados</li>
          ) : null}
        </ul>
      )}
    </div>
  )
}
