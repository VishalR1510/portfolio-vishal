import { skillCategories } from '../data/skills'

export function Capabilities() {
  return (
    <section id="capabilities" className="capabilities section-shell">
      <header className="section-header section-header--inline" data-reveal>
        <span className="section-index">/ 04</span>
        <h2>Technical<br />Capabilities</h2>
        <p>Tools and fundamentals used across software and data work.</p>
      </header>
      <div className="skill-grid">
        {skillCategories.map((category) => (
          <article className="skill-category" key={category.title} data-reveal>
            <div className="skill-heading">
              <span>{category.number}</span>
              <h3>{category.title}</h3>
            </div>
            <ul>
              {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
            <p>Refs: {category.projects.join(' / ')}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
