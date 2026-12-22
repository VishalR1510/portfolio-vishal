import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { useTheme } from '../../hooks/useTheme'

export function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -55%', threshold: [0, 0.25, 0.5] },
    )
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const goTo = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`navbar ${compact ? 'navbar--compact' : ''}`}>
      <button className="brand" onClick={() => goTo('home')} aria-label="Go to home">
        <img src="/vlogo.svg" alt="" />
      </button>
      <nav className={open ? 'nav-links nav-links--open' : 'nav-links'} aria-label="Primary navigation">
        {navigation.map((item) => (
          <button
            key={item.id}
            className={active === item.id ? 'nav-link is-active' : 'nav-link'}
            onClick={() => goTo(item.id)}
            aria-current={active === item.id ? 'page' : undefined}
          >
            <span>{item.number}</span>{item.label}
          </button>
        ))}
      </nav>
      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  )
}
