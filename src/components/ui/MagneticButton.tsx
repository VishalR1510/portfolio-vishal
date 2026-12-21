import { useRef, type MouseEvent, type ReactNode } from 'react'

export function MagneticButton({ children, className = '', href }: { children: ReactNode; className?: string; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia('(pointer:fine)').matches) return
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)'
  }
  return (
    <a ref={ref} className={`magnetic-button ${className}`} href={href} onMouseMove={move} onMouseLeave={reset}>
      {children}
    </a>
  )
}
