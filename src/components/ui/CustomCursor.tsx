import { useEffect, useRef } from 'react'

const interactiveSelector = 'a, button, [data-cursor]'
const gridSpacing = 36

type Point = { x: number; y: number }
type Ripple = Point & { startedAt: number }

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    const canvas = canvasRef.current
    const cursor = cursorRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !cursor || !context) return

    let width = window.innerWidth
    let height = window.innerHeight
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    let frame = 0
    let pointerPresent = false
    let lastMovement = 0
    let influence = 0
    const target: Point = { x: width / 2, y: height / 2 }
    const current: Point = { ...target }
    const trail: Point[] = Array.from({ length: 5 }, () => ({ ...target }))
    const ripples: Ripple[] = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      scheduleFrame()
    }

    const setHoverState = (targetElement: EventTarget | null) => {
      const element = targetElement instanceof Element ? targetElement : null
      cursor.classList.toggle('is-active', element?.closest(interactiveSelector) !== null && element !== null)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerPresent = true
      target.x = event.clientX
      target.y = event.clientY
      lastMovement = performance.now()
      cursor.classList.add('is-visible')
      cursor.style.setProperty('--cursor-x', `${target.x}px`)
      cursor.style.setProperty('--cursor-y', `${target.y}px`)
      scheduleFrame()
    }

    const onPointerOver = (event: PointerEvent) => {
      setHoverState(event.target)
    }

    const onPointerOut = (event: PointerEvent) => {
      setHoverState(event.relatedTarget)
      if (event.relatedTarget === null) {
        pointerPresent = false
        cursor.classList.remove('is-visible', 'is-active')
        scheduleFrame()
      }
    }

    const onClick = (event: MouseEvent) => {
      if (event.detail === 0) return
      ripples.push({ x: event.clientX, y: event.clientY, startedAt: performance.now() })
      if (ripples.length > 3) ripples.shift()
      scheduleFrame()
    }

    const onBlur = () => {
      pointerPresent = false
      cursor.classList.remove('is-visible', 'is-active')
      scheduleFrame()
    }

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height)

      const dx = target.x - current.x
      const dy = target.y - current.y
      current.x += dx * 0.14
      current.y += dy * 0.14

      const idle = now - lastMovement > 1400
      const targetInfluence = pointerPresent && !idle ? 1 : 0
      influence += (targetInfluence - influence) * 0.045

      if (influence > 0.002) {
        const glow = context.createRadialGradient(current.x, current.y, 0, current.x, current.y, 250)
        glow.addColorStop(0, `rgba(57, 133, 255, ${0.08 * influence})`)
        glow.addColorStop(1, 'rgba(57, 133, 255, 0)')
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      }

      const isLight = document.documentElement.dataset.theme === 'light'
      const dotRgb = isLight ? '80, 86, 100' : '146, 151, 161'

      for (let y = gridSpacing / 2; y < height; y += gridSpacing) {
        for (let x = gridSpacing / 2; x < width; x += gridSpacing) {
          const offsetX = x - current.x
          const offsetY = y - current.y
          const distance = Math.sqrt(offsetX * offsetX + offsetY * offsetY)
          const proximity = Math.max(0, 1 - distance / 145) ** 2 * influence
          const displacement = proximity * 4
          const pointX = x + (distance ? (offsetX / distance) * displacement : 0)
          const pointY = y + (distance ? (offsetY / distance) * displacement : 0)

          context.beginPath()
          context.arc(pointX, pointY, 0.7, 0, Math.PI * 2)
          context.fillStyle = `rgba(${dotRgb}, ${(isLight ? 0.16 : 0.12) + proximity * 0.2})`
          context.fill()
        }
      }

      trail.forEach((point, index) => {
        const follow = index === 0 ? current : trail[index - 1]
        point.x += (follow.x - point.x) * (0.2 - index * 0.02)
        point.y += (follow.y - point.y) * (0.2 - index * 0.02)
        if (influence <= 0.002) return
        context.beginPath()
        context.arc(point.x, point.y, 1.2 - index * 0.12, 0, Math.PI * 2)
        context.fillStyle = `rgba(57, 133, 255, ${(0.16 - index * 0.025) * influence})`
        context.fill()
      })

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index]
        const progress = (now - ripple.startedAt) / 650
        if (progress >= 1) {
          ripples.splice(index, 1)
          continue
        }
        context.beginPath()
        context.arc(ripple.x, ripple.y, 54 * (1 - (1 - progress) ** 2), 0, Math.PI * 2)
        context.strokeStyle = `rgba(57, 133, 255, ${(1 - progress) * 0.2})`
        context.lineWidth = 1
        context.stroke()
      }

      cursor.style.setProperty('--cursor-x', `${current.x}px`)
      cursor.style.setProperty('--cursor-y', `${current.y}px`)

      const trailMoving = trail.some((point) => Math.abs(point.x - current.x) > 0.5 || Math.abs(point.y - current.y) > 0.5)
      const pointerMoving = Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2
      const idleTransitioning = pointerPresent && idle && influence > 0.002
      if (pointerMoving || trailMoving || influence > 0.002 || idleTransitioning || ripples.length > 0) {
        frame = window.requestAnimationFrame(draw)
      } else {
        frame = 0
      }
    }

    function scheduleFrame() {
      if (!frame) frame = window.requestAnimationFrame(draw)
    }

    resize()
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    document.addEventListener('click', onClick)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('blur', onBlur)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      document.removeEventListener('click', onClick)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', resize)
      window.removeEventListener('blur', onBlur)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="cursor-environment" aria-hidden="true" />
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    </>
  )
}
