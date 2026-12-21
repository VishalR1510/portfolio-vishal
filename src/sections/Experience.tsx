import { ArrowUpRight } from 'lucide-react'
import { education, experience } from '../data/experience'
import type { TimelineEntry } from '../types'

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <article className="timeline-entry" data-reveal>
      <div className="timeline-marker"><span>{entry.number}</span></div>
      <div className="timeline-date">{entry.date}</div>
      <div className="timeline-content">
        <span className="timeline-location">{entry.location}</span>
        <h3>{entry.organization}</h3>
        <h4>{entry.role}</h4>
        <p>{entry.description}</p>
        <ul>
          {entry.responsibilities.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {entry.links.map((link) => (
          <a key={link.label} href={link.href}>{link.label} <ArrowUpRight size={14} /></a>
        ))}
      </div>
    </article>
  )
}

export function Experience() {
  return (
    <section id="experience" className="experience section-shell">
      <header className="section-header section-header--inline" data-reveal>
        <span className="section-index">/ 05</span>
        <h2>Experience<br />& Education</h2>
        <p>A timeline of practical work and academic development.</p>
      </header>
      <div className="timeline">
        {[...experience, ...education].map((entry) => <TimelineItem key={entry.organization} entry={entry} />)}
      </div>
    </section>
  )
}
