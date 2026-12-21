import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { MagneticButton } from '../components/ui/MagneticButton'

export function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-grid">
        <div className="hero-identity" data-reveal>
          <span className="section-index">/ 01</span>
          <img className="identity-logo" src="/vlogo.svg" alt="Vishal R logo" />
          <p>{profile.location} · {profile.timezone}</p>
        </div>
        <div className="hero-main">
          <h1 data-reveal>{profile.headline}</h1>
          <div className="hero-support" data-reveal>
            <p>{profile.introduction}</p>
            <ul>
              {profile.role.map((role) => <li key={role}>{role}</li>)}
            </ul>
          </div>
          <div className="hero-actions" data-reveal>
            <MagneticButton href="#work" className="button-primary">Explore work <ArrowDownRight size={18} /></MagneticButton>
            <MagneticButton href="#contact" className="button-secondary">Contact <ArrowUpRight size={18} /></MagneticButton>
          </div>
        </div>
        <div className="hero-availability" data-reveal>
          <span className="status-dot" />
          <span>{profile.availability}</span>
        </div>
      </div>
    </section>
  )
}
