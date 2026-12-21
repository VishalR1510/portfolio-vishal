import { useEffect, useState } from 'react'

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('portfolio-loaded'))
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (!visible) return
    let dismissalTimer = 0
    const exitTimer = window.setTimeout(() => {
      setExiting(true)
      dismissalTimer = window.setTimeout(() => {
        sessionStorage.setItem('portfolio-loaded', '1')
        setVisible(false)
      }, 850)
    }, 5000)
    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(dismissalTimer)
    }
  }, [visible])

  if (!visible) return null
  return (
    <div className={`loading-screen${exiting ? ' is-exiting' : ''}`} aria-label="Loading portfolio">
      <img className="loading-mark" src="/vlogo.svg" alt="Vishal R logo" />
      <div className="loading-track"><span /></div>
      <div className="loading-meta"><span>Portfolio / 2026</span><span>Initializing</span></div>
    </div>
  )
}
