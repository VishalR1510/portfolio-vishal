import { useEffect, useState } from 'react'

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('portfolio-loaded'))

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem('portfolio-loaded', '1')
    }, 5000)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible) return null
  return (
    <div className="loading-screen" aria-label="Loading portfolio">
      <img className="loading-mark" src="/vlogo.svg" alt="Vishal R logo" />
      <div className="loading-track"><span /></div>
      <div className="loading-meta"><span>Portfolio / 2026</span><span>Initializing</span></div>
    </div>
  )
}
