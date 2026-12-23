import { useId, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skillCategories } from '../data/skills'

gsap.registerPlugin(ScrollTrigger)

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)
  const sectionId = useId()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      media.add('(prefers-reduced-motion: no-preference)', () => {
        const intro = gsap.timeline({
          scrollTrigger: {
            trigger: section.querySelector('.capabilities-header'),
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        })

        const titleLines = section.querySelectorAll('.capabilities-title-line > span')
        const titleLine = titleLines[0]
        const secondTitleLine = titleLines[1]

        intro
          .fromTo(
            section.querySelector('.capabilities-kicker'),
            { x: -12, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
          )
          .fromTo(
            titleLine,
            { yPercent: 110 },
            { yPercent: 0, duration: 0.7, ease: 'power3.out' },
            '-=0.18',
          )
          .fromTo(
            secondTitleLine,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0)', duration: 0.7, ease: 'power2.inOut' },
            '-=0.48',
          )
          .fromTo(
            section.querySelector('.capabilities-intro'),
            { x: 18, autoAlpha: 0 },
            { x: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.out' },
            '-=0.34',
          )

        const layouts = gsap.matchMedia()
        layouts.add('(min-width: 641px)', () => {
          section.querySelectorAll<HTMLElement>('.skill-category').forEach((category, index) => {
            const number = category.querySelector('.skill-category__number')
            const title = category.querySelector('.skill-category__title')
            const skills = category.querySelector('.capabilities-skills')
            const divider = category.querySelector('.capabilities-divider')
            const entersFromLeft = index % 2 === 0

            gsap.set(divider, { transformOrigin: entersFromLeft ? 'left center' : 'right center' })

            const reveal = gsap.timeline({
              scrollTrigger: {
                trigger: category,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            })

            reveal
              .fromTo(
                number,
                entersFromLeft
                  ? { scale: 0.78, rotation: -5, autoAlpha: 0, transformOrigin: 'left bottom' }
                  : { y: 10, autoAlpha: 0 },
                { scale: 1, rotation: 0, y: 0, autoAlpha: 1, duration: 0.48, ease: 'power2.out' },
              )
              .fromTo(
                title,
                entersFromLeft
                  ? { clipPath: 'inset(0 100% 0 0)' }
                  : { clipPath: 'inset(0 0 0 100%)' },
                { clipPath: 'inset(0 0 0 0)', duration: 0.58, ease: 'power2.inOut' },
                '-=0.2',
              )
              .fromTo(
                skills,
                entersFromLeft
                  ? { clipPath: 'inset(100% 0 0 0)' }
                  : { x: 18, autoAlpha: 0 },
                { clipPath: 'inset(0 0 0 0)', x: 0, autoAlpha: 1, duration: 0.55, ease: 'power2.out' },
                '-=0.3',
              )
              .fromTo(
                divider,
                { scaleX: 0 },
                { scaleX: 1, duration: 0.55, ease: 'power2.inOut' },
                0,
              )
          })
        })

        layouts.add('(max-width: 640px)', () => {
          section.querySelectorAll<HTMLElement>('.skill-category').forEach((category) => {
            const number = category.querySelector('.skill-category__number')
            const skills = category.querySelector('.capabilities-skills')
            const divider = category.querySelector('.capabilities-divider')

            const reveal = gsap.timeline({
              scrollTrigger: {
                trigger: category,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            })

            reveal
              .fromTo(
                divider,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
              )
              .fromTo(
                number,
                { autoAlpha: 0 },
                { autoAlpha: 1, duration: 0.25, ease: 'none' },
                '-=0.2',
              )
              .fromTo(
                skills,
                { y: 8, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
                '-=0.1',
              )
          })
        })

        return () => layouts.revert()
      })

      return () => media.revert()
    }, section)

    return () => context.revert()
  }, [])

  const isEngaged = activeCategory !== null || hoveredCategory !== null

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className={`capabilities section-shell${isEngaged ? ' has-engaged-category' : ''}`}
      aria-labelledby="capabilities-title"
    >
      <header className="capabilities-header">
        <div className="capabilities-kicker">
          <span>04 /</span>
          <span>TECHNICAL INDEX</span>
        </div>
        <p className="capabilities-intro">
          Technologies and engineering foundations I use to build software, shape data, and explore applied machine learning.
        </p>
        <h2 className="capabilities-title" id="capabilities-title">
          <span className="capabilities-title-line"><span>TECHNICAL</span></span>
          <span className="capabilities-title-line"><span>CAPABILITIES</span></span>
        </h2>
      </header>

      <div className="skill-grid" aria-label="Technical capability categories">
        {skillCategories.map((category) => {
          const isExpanded = activeCategory === category.number
          const isHovered = hoveredCategory === category.number
          const detailsId = `${sectionId}-details-${category.number}`

          return (
            <article
              className={`skill-category${isExpanded ? ' is-expanded' : ''}${isHovered ? ' is-hovered' : ''}`}
              key={category.number}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHoveredCategory(category.number)
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setHoveredCategory(null)
              }}
              onFocus={() => setHoveredCategory(category.number)}
              onBlur={() => setHoveredCategory(null)}
            >
              <span className="capabilities-divider" aria-hidden="true" />
              <div className="skill-category__top">
                <span className="skill-category__number">{category.number}</span>
                <button
                  className="skill-category__toggle"
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={detailsId}
                  onClick={() => setActiveCategory(isExpanded ? null : category.number)}
                >
                  <span className="skill-category__title">{category.title}</span>
                  <span className="skill-category__toggle-status" aria-hidden="true">
                    {isExpanded ? 'CLOSE' : 'EXPAND'}
                  </span>
                </button>
              </div>
              <div className="skill-category__content" id={detailsId}>
                <ul className="capabilities-skills" aria-label={`${category.title} skills`}>
                  {category.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
                <div
                  className="category-projects"
                  aria-hidden={!isExpanded && !isHovered}
                >
                  <div className="category-projects__inner">
                    <span>RELATED WORK</span>
                    <ul>
                      {category.projects.map((project) => <li key={project}>{project}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
