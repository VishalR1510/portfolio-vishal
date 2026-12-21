import { ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="footer">
      <button className="brand" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Go to home">
        <img src="/vlogo.svg" alt="" />
      </button>
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
      </div>
      <p className="footer-tech">React / GSAP / TypeScript</p>
    </footer>
  )
}
