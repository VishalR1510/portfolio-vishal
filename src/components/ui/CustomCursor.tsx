import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [active, setActive] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    const move = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY })
    const enter = (event: MouseEvent) => setActive((event.target as HTMLElement).closest('a, button, [data-cursor]') !== null)
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', enter)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', enter)
    }
  }, [])
  return <div className={`custom-cursor ${active ? 'is-active' : ''}`} style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }} />
}
