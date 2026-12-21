import { ArrowUpRight, Download, FolderGit, Network, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { MagneticButton } from '../components/ui/MagneticButton'

export function Contact() {
  return (
    <section id="contact" className="contact section-shell">
      <div className="contact-grid">
        <span className="section-index">/ 07</span>
        <h2 data-reveal>Let’s build something<br /><em>with purpose.</em></h2>
        <div className="contact-action" data-reveal>
          <MagneticButton href={`mailto:${profile.email}`} className="button-primary contact-button">
            Start a conversation <ArrowUpRight size={20} />
          </MagneticButton>
        </div>
        <div className="contact-details" data-reveal>
          <a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><FolderGit size={16} />GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Network size={16} />LinkedIn</a>
          <a href={profile.resume} target="_blank" rel="noreferrer"><Download size={16} />Resume</a>
        </div>
      </div>
    </section>
  )
}
