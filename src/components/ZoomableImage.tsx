import { useEffect, useRef, useState, type PointerEvent } from 'react'

type Point = { x: number; y: number }
type View = Point & { scale: number }
const INITIAL: View = { scale: 1, x: 0, y: 0 }

export function ZoomableImage({ src, alt }: { src: string; alt: string }) {
  const [view, setView] = useState<View>(INITIAL)
  const current = useRef<View>(INITIAL)
  const image = useRef<HTMLImageElement>(null)
  const surface = useRef<HTMLButtonElement>(null)
  const pointers = useRef(new Map<number, Point>())
  const moved = useRef(false)
  const start = useRef<Point>({ x: 0, y: 0 })

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const reset = () => {
      current.current = INITIAL
      setView(INITIAL)
      pointers.current.clear()
    }
    window.addEventListener('resize', reset)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('resize', reset)
    }
  }, [])

  const update = (next: View) => {
    const scale = Math.max(1, Math.min(4, next.scale))
    const limitX = ((image.current?.clientWidth ?? 0) * (scale - 1)) / 2
    const limitY = ((image.current?.clientHeight ?? 0) * (scale - 1)) / 2
    const bounded = {
      scale,
      x: Math.max(-limitX, Math.min(limitX, next.x)),
      y: Math.max(-limitY, Math.min(limitY, next.y)),
    }
    current.current = bounded
    setView(bounded)
  }

  const point = (event: PointerEvent<HTMLButtonElement>): Point => ({ x: event.clientX, y: event.clientY })
  const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
  const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    if (pointers.current.size === 0) {
      moved.current = false
      start.current = point(event)
    }
    pointers.current.set(event.pointerId, point(event))
    if (pointers.current.size > 1) moved.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const previous = pointers.current.get(event.pointerId)
    if (!previous) return
    const before = [...pointers.current.values()]
    const next = point(event)
    pointers.current.set(event.pointerId, next)
    if (distance(start.current, next) > 5) moved.current = true
    const active = current.current
    if (pointers.current.size === 2) {
      const after = [...pointers.current.values()]
      const oldDistance = distance(before[0], before[1])
      if (oldDistance < 1) return
      const scale = Math.max(1, Math.min(4, active.scale * distance(after[0], after[1]) / oldDistance))
      const ratio = scale / active.scale
      const rect = event.currentTarget.getBoundingClientRect()
      const oldMid = midpoint(before[0], before[1])
      const newMid = midpoint(after[0], after[1])
      update({
        scale,
        x: newMid.x - rect.left - rect.width / 2 - (oldMid.x - rect.left - rect.width / 2 - active.x) * ratio,
        y: newMid.y - rect.top - rect.height / 2 - (oldMid.y - rect.top - rect.height / 2 - active.y) * ratio,
      })
    } else if (pointers.current.size === 1 && active.scale > 1) {
      update({ ...active, x: active.x + next.x - previous.x, y: active.y + next.y - previous.y })
    }
  }

  return (
    <button
      ref={surface}
      type="button"
      aria-label={view.scale > 1 ? 'Restablecer zoom de la foto' : 'Acercar foto'}
      aria-pressed={view.scale > 1}
      className={`flex h-[82svh] w-[90vw] touch-none select-none items-center justify-center overflow-hidden rounded-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${view.scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => pointers.current.delete(event.pointerId)}
      onPointerCancel={(event) => {
        moved.current = true
        pointers.current.delete(event.pointerId)
      }}
      onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}
      onClick={(event) => {
        if (event.detail !== 0 && moved.current) return
        if (current.current.scale > 1) {
          update(INITIAL)
        } else {
          const rect = event.currentTarget.getBoundingClientRect()
          update({
            scale: 2.5,
            x: event.detail === 0 ? 0 : -(event.clientX - rect.left - rect.width / 2) * 1.5,
            y: event.detail === 0 ? 0 : -(event.clientY - rect.top - rect.height / 2) * 1.5,
          })
        }
      }}
    >
      <img
        ref={image}
        src={src}
        alt={alt}
        draggable={false}
        className="pointer-events-none max-h-full max-w-full rounded-[16px] object-contain will-change-transform"
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
      />
    </button>
  )
}
