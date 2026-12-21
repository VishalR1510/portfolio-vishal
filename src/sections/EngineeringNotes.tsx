import { ArrowUpRight } from 'lucide-react'
import { notes } from '../data/notes'

export function EngineeringNotes() {
  return (
    <section id="engineering-notes" className="engineering-notes section-shell">
      <header className="section-header section-header--inline" data-reveal>
        <span className="section-index">/ 03</span>
        <h2>Engineering<br />Notes</h2>
        <p>A technical journal of experiments and architectural decisions.</p>
      </header>
      <div className="note-list">
        {notes.map((note) => (
          <a className="note-row" href={note.href} key={note.number} data-reveal>
            <span className="note-number">{note.number}</span>
            <div>
              <span className="note-category">{note.category}</span>
              <h3>{note.title}</h3>
            </div>
            <p>{note.summary}</p>
            <div className="note-meta">
              <span>{note.date}</span>
              <span>{note.readingTime}</span>
              <ArrowUpRight size={18} />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
