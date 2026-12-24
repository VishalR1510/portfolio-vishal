import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { profile } from '../data/profile'
import { education } from '../data/experience'
import { projects } from '../data/projects'

const principles = [
  {
    number: '01',
    title: 'Understand before building.',
    explanation: 'Start with the system, its constraints and the problem it is meant to solve.',
  },
  {
    number: '02',
    title: 'Experiment through implementation.',
    explanation: 'Turn ideas into small working systems, then learn from what the implementation reveals.',
  },
  {
    number: '03',
    title: 'Build solutions around real problems.',
    explanation: 'Keep the use case, context and practical value at the center of technical decisions.',
  },
]

const focusLabels = ['BUILDING', 'LEARNING', 'EXPLORING'] as const
type FocusLabel = (typeof focusLabels)[number]

const focusContent: Record<FocusLabel, { eyebrow: string; title: string; items: string[] }> = {
  BUILDING: {
    eyebrow: 'PORTFOLIO PROJECT WORK',
    title: 'Turning selected ideas into working software.',
    items: projects.map((project) => `${project.title} — ${project.category}`),
  },
  LEARNING: {
    eyebrow: 'ACADEMIC AND PRACTICAL FOUNDATIONS',
    title: 'Strengthening how software systems are understood.',
    items: [
      `${education[0]?.role ?? 'Computer Science and Engineering'} coursework`,
      'Full-stack development foundations',
      'Applied machine learning and model evaluation',
    ],
  },
  EXPLORING: {
    eyebrow: 'AREAS OF CONTINUING INTEREST',
    title: 'Looking beneath the interface at the systems beneath it.',
    items: [
      'Retrieval and information systems',
      'System design and software architecture',
      'Responsible implementation of intelligent tools',
    ],
  },
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [activePrinciple, setActivePrinciple] = useState(0)
  const [hoveredPrinciple, setHoveredPrinciple] = useState<number | null>(null)
  const [activeFocus, setActiveFocus] = useState<FocusLabel>('BUILDING')
  const effectivePrinciple = hoveredPrinciple ?? activePrinciple

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      if (reducedMotion) return

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.about-identifier'),
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 78%', once: true },
        },
      )

      section.querySelectorAll<HTMLElement>('.about-headline-line').forEach((line, index) => {
        gsap.fromTo(
          line,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.85,
            delay: index * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 72%', once: true },
          },
        )
      })

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.about-intro-reveal'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.about-introduction', start: 'top 82%', once: true },
        },
      )

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.about-visual-reveal'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.about-visual', start: 'top 82%', once: true },
        },
      )

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.philosophy-entry'),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.philosophy-list', start: 'top 82%', once: true },
        },
      )

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.about-divider'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '.about-divider', start: 'top 88%', once: true },
        },
      )

      gsap.fromTo(
        section.querySelectorAll<HTMLElement>('.focus-selector, .focus-panel'),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.current-focus', start: 'top 84%', once: true },
        },
      )

      const image = section.querySelector<HTMLElement>('[data-about-parallax]')
      if (image && window.matchMedia('(min-width: 701px)').matches) {
        gsap.to(image, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-visual',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
    }, section)

    return () => context.revert()
  }, [])

  useEffect(() => {
    const content = contentRef.current
    if (!content || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(
      content,
      { y: 8, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.32, ease: 'power2.out', overwrite: true },
    )
  }, [activeFocus])

  const currentFocus = focusContent[activeFocus]

  const selectFocusFromKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    let nextIndex = index
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + focusLabels.length) % focusLabels.length
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % focusLabels.length
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = focusLabels.length - 1
    const nextLabel = focusLabels[nextIndex]
    if (!nextLabel) return
    setActiveFocus(nextLabel)
    sectionRef.current?.querySelector<HTMLButtonElement>(`#about-focus-${nextLabel.toLowerCase()}`)?.focus()
  }

  return (
    <section id="about" ref={sectionRef} className="about section-shell">
      <span className="about-identifier">06 / BEHIND THE WORK</span>

      <div className="about-introduction">
        <h2 className="about-headline" aria-label="The person behind the engineering">
          <span className="about-headline-mask"><span className="about-headline-line">THE PERSON</span></span>
          <span className="about-headline-mask"><span className="about-headline-line">BEHIND THE</span></span>
          <span className="about-headline-mask about-headline-accent"><span className="about-headline-line">ENGINEERING</span></span>
        </h2>
        <div className="about-introduction-copy">
          <p className="about-intro-reveal about-lead">I&apos;m drawn to software that makes complex systems understandable.</p>
          <p className="about-intro-reveal">
            I&apos;m studying Computer Science and Engineering at {education[0]?.organization ?? 'my university'}
            {' '}in Chennai, where I&apos;m building my foundation in software engineering.
            I&apos;m interested in full-stack development and applied machine learning,
            and I learn by turning ideas into clear, working implementations.
          </p>
        </div>
      </div>

      <span className="about-divider" aria-hidden="true" />

      <div className="about-visual">
        <figure className="about-image-frame about-visual-reveal">
          <img src="/vishal_picture.jpeg" alt="Portrait of Vishal R." loading="lazy" data-about-parallax />
          <figcaption>
            <span>PERSONAL FILE / 01</span>
            <span>{profile.location}</span>
          </figcaption>
        </figure>
        <aside className="about-image-note about-visual-reveal" aria-label="Personal note">
          <span>00 / IN PROGRESS</span>
          <p>A practice of observing carefully, asking better questions and learning through implementation.</p>
        </aside>
      </div>

      <span className="about-divider" aria-hidden="true" />

      <div className="engineering-philosophy">
        <header className="philosophy-heading">
          <span className="about-kicker">07 / ENGINEERING PHILOSOPHY</span>
          <p>Working principles that guide how I approach software.</p>
        </header>
        <div className="philosophy-list">
          {principles.map((principle, index) => {
            const isActive = effectivePrinciple === index
            const explanationId = `about-principle-${principle.number}`
            return (
              <article
                key={principle.number}
                className={`philosophy-entry${isActive ? ' is-active' : ''}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setHoveredPrinciple(index)
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') setHoveredPrinciple(null)
                }}
              >
                <button
                  type="button"
                  className="philosophy-toggle"
                  aria-expanded={isActive}
                  aria-controls={explanationId}
                  onFocus={() => setHoveredPrinciple(index)}
                  onBlur={() => setHoveredPrinciple(null)}
                  onClick={() => setActivePrinciple(index)}
                >
                  <span className="philosophy-number">{principle.number}</span>
                  <span className="philosophy-title">{principle.title}</span>
                  <span className="philosophy-mark" aria-hidden="true">+</span>
                </button>
                <div id={explanationId} className="philosophy-explanation" aria-hidden={!isActive} inert={!isActive}>
                  <p>{principle.explanation}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <span className="about-divider" aria-hidden="true" />

      <div className="current-focus">
        <header className="focus-heading">
          <span className="about-kicker">08 / CURRENT FOCUS</span>
          <p>A compact view of the work and interests in the existing portfolio.</p>
        </header>
        <div className="focus-selector" role="tablist" aria-label="Current focus category">
          {focusLabels.map((label, index) => (
            <button
              key={label}
              id={`about-focus-${label.toLowerCase()}`}
              type="button"
              role="tab"
              aria-selected={activeFocus === label}
              aria-controls="about-focus-panel"
              tabIndex={activeFocus === label ? 0 : -1}
              className={activeFocus === label ? 'is-active' : ''}
              onClick={() => setActiveFocus(label)}
              onKeyDown={(event) => selectFocusFromKeyboard(event, index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          ref={contentRef}
          id="about-focus-panel"
          className="focus-panel"
          role="tabpanel"
          aria-labelledby={`about-focus-${activeFocus.toLowerCase()}`}
          aria-live="polite"
        >
          <span className="focus-eyebrow">{currentFocus.eyebrow}</span>
          <h3>{currentFocus.title}</h3>
          <ul>
            {currentFocus.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
