import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowUpRight, Download, FolderGit, Network, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { MagneticButton } from '../components/ui/MagneticButton'

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.contact-divider'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 88%', once: true },
        },
      )
      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.contact-reveal'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )
    }, section)

    return () => context.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="contact section-shell">
      <span className="contact-divider" aria-hidden="true" />
      <div className="contact-layout">
        <span className="contact-identifier contact-reveal">07 / START A CONVERSATION</span>
        <h2 className="contact-reveal">
          Let&apos;s build<br />
          <em>with purpose.</em>
        </h2>
        <div className="contact-side">
          <p className="contact-reveal">
            Interested in software engineering, product work or a thoughtful technical conversation.
          </p>
          <MagneticButton href={`mailto:${profile.email}`} className="button-primary contact-button contact-reveal">
            Start a conversation <ArrowUpRight size={20} />
          </MagneticButton>
        </div>
      </div>
      <nav className="contact-details contact-reveal" aria-label="Contact links">
        <a href={`mailto:${profile.email}`}><Mail size={16} /><span>Email</span><small>{profile.email}</small></a>
        <a href={profile.github} target="_blank" rel="noreferrer"><FolderGit size={16} /><span>GitHub</span><small>VishalR1510</small></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Network size={16} /><span>LinkedIn</span><small>Vishal R.</small></a>
        <a href={profile.resume} target="_blank" rel="noreferrer"><Download size={16} /><span>Resume</span><small>PDF</small></a>
      </nav>
      <span className="contact-divider" aria-hidden="true" />
    </section>
  )
}
