import { ArrowUpRight, FolderGit } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../types'

function ProjectPresentation({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project project--${index % 2 === 0 ? 'wide' : 'offset'}`} id={project.id} data-reveal>
      <div className="project-index">
        <span>Project / {project.number}</span>
        <span>{project.category}</span>
      </div>
      <div className="project-media" data-cursor>
        <div className="project-placeholder" data-parallax>
          <div className="project-placeholder-grid" />
          <span className="project-placeholder-mark">{project.number}</span>
          <div className="project-placeholder-label">
            <span>Image placeholder</span>
            <strong>{project.title}</strong>
          </div>
        </div>
      </div>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="project-stack" aria-label="Technology stack">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer">GitHub <FolderGit size={15} /></a>
          <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>
          <a href={project.caseStudy}>Case study <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </article>
  )
}

export function SelectedWork() {
  return (
    <section id="work" className="selected-work section-shell">
      <header className="section-header" data-reveal>
        <span className="section-index">/ 02</span>
        <h2>Selected<br />Work</h2>
        <p>Three case studies in systems, interfaces and machine learning.</p>
      </header>
      <div className="projects">
        {projects.map((project, index) => <ProjectPresentation key={project.id} project={project} index={index} />)}
      </div>
    </section>
  )
}
