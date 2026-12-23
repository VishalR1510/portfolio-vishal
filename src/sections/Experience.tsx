import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { education, experience } from '../data/experience'
import { scrollToElement } from '../hooks/useMotion'
import type { TimelineEntry } from '../types'

type TimelineMilestone = {
  entry: TimelineEntry
  category: 'Experience' | 'Education'
  year: string
}

const milestones: TimelineMilestone[] = [
  ...experience.map((entry) => ({ entry, category: 'Experience' as const })),
  ...education.map((entry) => ({ entry, category: 'Education' as const })),
].map((milestone) => ({
  ...milestone,
  year: milestone.entry.date.match(/\b(?:19|20)\d{2}\b/)?.[0] ?? milestone.entry.date,
}))

function TimelineItem({
  milestone,
  active,
  itemRef,
}: {
  milestone: TimelineMilestone
  active: boolean
  itemRef: (element: HTMLElement | null) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const { entry, category } = milestone
  const hasDetails = entry.responsibilities.length > 0 || entry.links.length > 0
  const detailsId = `timeline-details-${entry.number}`

  return (
    <article
      id={`timeline-entry-${entry.number}`}
      ref={itemRef}
      className={`timeline-entry${active ? ' is-active' : ''}`}
      data-category={category.toLowerCase()}
      data-timeline-entry
      aria-current={active ? 'step' : undefined}
    >
      <div className="timeline-meta">
        <span className="timeline-date">{entry.date}</span>
        <span className="timeline-category">{category}</span>
      </div>
      <span className="timeline-marker" aria-hidden="true"><span>{entry.number}</span></span>
      <div className="timeline-content">
        <span className="timeline-location">{entry.location}</span>
        <h3>{entry.organization}</h3>
        <h4>{entry.role}</h4>
        <p className="timeline-description">{entry.description}</p>
        {hasDetails && (
          <>
            <button
              type="button"
              className="timeline-details-toggle"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded((value) => !value)}
            >
              <span>{expanded ? 'Hide details' : 'Additional details'}</span>
              <ArrowDown size={14} aria-hidden="true" />
            </button>
            <div
              id={detailsId}
              className={`timeline-details${expanded ? ' is-open' : ''}`}
              aria-hidden={!expanded}
              inert={!expanded}
              onTransitionEnd={(event) => {
                if (event.propertyName === 'grid-template-rows') ScrollTrigger.refresh()
              }}
            >
              <div className="timeline-details-inner">
                {entry.responsibilities.length > 0 && (
                  <ul>
                    {entry.responsibilities.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {entry.links.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </article>
  )
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const total = milestones.length

  useEffect(() => {
    const section = sectionRef.current
    const timeline = timelineRef.current
    const entries = itemRefs.current.filter((entry): entry is HTMLElement => entry !== null)
    if (!section || !timeline || entries.length === 0) return

    const markers = entries
      .map((entry) => entry.querySelector<HTMLElement>('.timeline-marker'))
      .filter((marker): marker is HTMLElement => marker !== null)
    if (markers.length !== entries.length) return
    const firstMarker = markers[0]
    if (!firstMarker) return

    let progressElement: HTMLElement | null = null
    const updateProgressLine = (scrollProgress: number) => {
      if (!progressElement) return
      progressElement.style.setProperty('--progress-scale', String(Math.max(0, Math.min(1, scrollProgress))))
    }

    const updateRailBounds = () => {
      const timelineBounds = timeline.getBoundingClientRect()
      const firstMarkerBounds = firstMarker.getBoundingClientRect()
      const lineTop = firstMarkerBounds.top - timelineBounds.top + firstMarkerBounds.height / 2
      timeline.style.setProperty('--timeline-line-top', `${lineTop}px`)
      timeline.style.setProperty('--timeline-line-bottom', '-1px')
    }

    updateRailBounds()
    const resizeObserver = new ResizeObserver(updateRailBounds)
    resizeObserver.observe(timeline)
    window.addEventListener('resize', updateRailBounds)

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      progressElement = timeline.querySelector<HTMLElement>('.timeline-progress')
      if (progressElement) {
        ScrollTrigger.create({
          trigger: firstMarker,
          start: 'center 54%',
          endTrigger: timeline,
          end: 'bottom 54%',
          onUpdate: (trigger) => {
            updateProgressLine(trigger.progress)
          },
        })
      }

      const activateMilestone = (index: number) => {
        setActiveIndex(index)
      }

      entries.forEach((entry, index) => {
        const marker = markers[index]
        if (!marker) return
        ScrollTrigger.create({
          trigger: marker,
          start: 'center 54%',
          onEnter: () => {
            entry.classList.add('is-visited')
            activateMilestone(index)
          },
          onEnterBack: () => {
            entry.classList.add('is-visited')
            activateMilestone(index)
          },
          onLeaveBack: () => activateMilestone(Math.max(0, index - 1)),
        })

        if (!reducedMotion) {
          const revealTargets = entry.querySelectorAll<HTMLElement>(
            '.timeline-date, .timeline-category, .timeline-location, h3, h4, .timeline-description, .timeline-details-toggle',
          )
          gsap.fromTo(revealTargets, { y: 14, opacity: 0 }, {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.055,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: entry,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          })
        }
      })
    }, section)

    return () => {
      context.revert()
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateRailBounds)
    }
  }, [])

  const activeNumber = String(activeIndex + 1).padStart(2, '0')
  const totalNumber = String(total).padStart(2, '0')

  return (
    <section id="experience" ref={sectionRef} className="experience section-shell">
      <header className="experience-heading" data-reveal>
        <span className="experience-kicker">05 / PROFESSIONAL JOURNEY</span>
        <div className="experience-heading-main">
          <h2>Experience<br />&amp; Education</h2>
          <p>A timeline of practical work and academic development.</p>
        </div>
        <div className="experience-tools">
          <nav className="timeline-nav" aria-label="Jump to a milestone">
            {milestones.map(({ entry, year }, index) => (
              <button
                key={entry.organization}
                type="button"
                className={`timeline-nav-item${activeIndex === index ? ' is-active' : ''}`}
                aria-label={`Jump to ${year}: ${entry.organization}`}
                aria-current={activeIndex === index ? 'step' : undefined}
                onClick={() => {
                  const target = document.getElementById(`timeline-entry-${entry.number}`)
                  if (target) scrollToElement(target)
                }}
              >
                <span>{year}</span>
                <small>{entry.number}</small>
              </button>
            ))}
          </nav>
          <p className="timeline-counter" aria-live="polite">
            <span>{activeNumber}</span> / {totalNumber}
          </p>
        </div>
      </header>

      <div className="timeline" ref={timelineRef}>
        <span className="timeline-rail" aria-hidden="true" />
        <span className="timeline-progress" aria-hidden="true" />
        {milestones.map((milestone, index) => (
          <TimelineItem
            key={milestone.entry.organization}
            milestone={milestone}
            active={activeIndex === index}
            itemRef={(element) => { itemRefs.current[index] = element }}
          />
        ))}
      </div>
    </section>
  )
}
