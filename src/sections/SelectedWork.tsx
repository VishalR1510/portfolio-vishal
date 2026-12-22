import { useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ArrowUpRight, FolderGit } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/projects'
import type { Project } from '../types'

gsap.registerPlugin(ScrollTrigger)

const INITIAL_HOLD = 0.08
const STEP_HOLD = 0.14
const END_HOLD = 0.12
const TRANSITION_DURATION = 1
const STEP_STRIDE = TRANSITION_DURATION + STEP_HOLD

interface CardPose {
  yPercent: number
  y: number
  scale: number
  scrim: number
}

function getStackMetrics(count: number) {
  const behindSlots = Math.min(Math.max(count - 1, 0), 3)
  const headroom = behindSlots === 0 ? 0 : behindSlots === 1 ? 22 : behindSlots === 2 ? 42 : 58
  const peek = behindSlots === 0 ? 0 : behindSlots === 1 ? 30 : behindSlots === 2 ? 54 : 58
  return { headroom, peek }
}

function getCardPose(cardIndex: number, activeStep: number): CardPose {
  const delta = cardIndex - activeStep

  if (delta === 0) {
    return { yPercent: 0, y: 0, scale: 1, scrim: 0 }
  }

  if (delta < 0) {
    const depth = -delta
    if (depth === 1) {
      return { yPercent: 0, y: -22, scale: 0.955, scrim: 0.34 }
    }
    if (depth === 2) {
      return { yPercent: 0, y: -42, scale: 0.91, scrim: 0.56 }
    }
    const extra = depth - 2
    return {
      yPercent: 0,
      y: -Math.min(42 + extra * 8, 58),
      scale: Math.max(0.84, 0.91 - extra * 0.025),
      scrim: Math.min(0.76, 0.56 + extra * 0.08),
    }
  }

  const depth = delta
  if (depth === 1) {
    return { yPercent: 100, y: 10, scale: 0.965, scrim: 0.16 }
  }
  if (depth === 2) {
    return { yPercent: 100, y: 28, scale: 0.93, scrim: 0.3 }
  }
  return { yPercent: 100, y: 64, scale: 0.9, scrim: 0.5 }
}

function ProjectDetails({ project }: { project: Project }) {
  const technologies = [...new Set([...project.stack, ...project.details.technologies])]

  return (
    <div className="work-details">
      <div className="work-detail">
        <span>Overview</span>
        <p>{project.description}</p>
      </div>
      <div className="work-detail">
        <span>Problem</span>
        <p>{project.details.problem}</p>
      </div>
      <div className="work-detail">
        <span>Technical approach</span>
        <p>{project.details.solution} {project.details.architecture}</p>
      </div>
      <div className="work-technologies">
        <span>Technologies</span>
        <ul className="project-stack" aria-label="Technologies used">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer">GitHub <FolderGit size={15} /></a>
        <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15} /></a>
        <a href={project.caseStudy}>Case study <ArrowUpRight size={15} /></a>
      </div>
    </div>
  )
}

export function SelectedWork() {
  const showcaseRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const { headroom, peek } = getStackMetrics(projects.length)
  const showcaseStyle = {
    '--stack-headroom': `${headroom}px`,
    '--stack-peek': `${peek}px`,
  } as CSSProperties

  useLayoutEffect(() => {
    const showcase = showcaseRef.current
    if (!showcase || projects.length === 0) return

    const media = gsap.matchMedia()
    media.add('(min-width: 701px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = Array.from(showcase.querySelectorAll<HTMLElement>('.work-image'))
      const scrims = cards.map((card) => card.querySelector<HTMLElement>('.work-image-scrim'))
      const detailPanels = Array.from(showcase.querySelectorAll<HTMLElement>('.work-project-details'))
      const detailInners = detailPanels.map((panel) => panel.querySelector<HTMLElement>('.work-project-details-inner'))
      const headings = Array.from(showcase.querySelectorAll<HTMLElement>('.work-project-heading'))
      const headingTitles = headings.map((heading) => heading.querySelector<HTMLElement>('h3'))

      let detailHeights = detailInners.map((inner) => inner?.offsetHeight ?? 0)
      let baseHeadingFontSizes = headingTitles.map((title) => (title ? parseFloat(getComputedStyle(title).fontSize) || 24 : 24))
      let baseHeadingPaddingY = headings.map((heading) => parseFloat(getComputedStyle(heading).paddingTop) || 18)

      const measureMetrics = () => {
        detailHeights = detailInners.map((inner) => inner?.offsetHeight ?? 0)
        // Temporarily clear inline heading sizing to measure natural responsive CSS values.
        const savedStyles = headings.map((heading, i) => ({
          paddingTop: heading.style.paddingTop,
          paddingBottom: heading.style.paddingBottom,
          fontSize: headingTitles[i]?.style.fontSize ?? '',
        }))
        headings.forEach((heading, i) => {
          heading.style.paddingTop = ''
          heading.style.paddingBottom = ''
          if (headingTitles[i]) headingTitles[i].style.fontSize = ''
        })
        baseHeadingFontSizes = headingTitles.map((title) => (title ? parseFloat(getComputedStyle(title).fontSize) || 24 : 24))
        baseHeadingPaddingY = headings.map((heading) => parseFloat(getComputedStyle(heading).paddingTop) || 18)
        headings.forEach((heading, i) => {
          heading.style.paddingTop = savedStyles[i].paddingTop
          heading.style.paddingBottom = savedStyles[i].paddingBottom
          if (headingTitles[i]) headingTitles[i].style.fontSize = savedStyles[i].fontSize
        })
      }

      const minimizedFontSize = 13
      const minimizedPaddingY = 8

      // Establish deliberate initial resting state (Project 01 at front, others layered underneath).
      cards.forEach((card, index) => {
        const pose = getCardPose(index, 0)
        gsap.set(card, {
          yPercent: pose.yPercent,
          y: pose.y,
          scale: pose.scale,
          zIndex: index + 1,
          force3D: true,
        })
        if (scrims[index]) {
          gsap.set(scrims[index], { opacity: pose.scrim })
        }
      })

      detailPanels.forEach((panel, index) => {
        const isFirst = index === 0
        gsap.set(panel, {
          height: isFirst ? detailHeights[index] : 0,
          autoAlpha: isFirst ? 1 : 0,
          y: isFirst ? 0 : 10,
        })
      })

      headings.forEach((heading, index) => {
        gsap.set(heading, {
          paddingTop: baseHeadingPaddingY[index],
          paddingBottom: baseHeadingPaddingY[index],
          opacity: 1,
        })
        const title = headingTitles[index]
        if (title) {
          gsap.set(title, { fontSize: baseHeadingFontSizes[index] })
        }
      })

      setActiveIndex(0)

      const transitionCount = projects.length - 1
      if (transitionCount <= 0) {
        return
      }

      const syncActiveIndex = (currentTime: number) => {
        let nextIndex = 0
        for (let step = 0; step < transitionCount; step++) {
          const switchPoint = INITIAL_HOLD + step * STEP_STRIDE + 0.46
          if (currentTime >= switchPoint) {
            nextIndex = step + 1
          }
        }
        setActiveIndex((current) => (current === nextIndex ? current : nextIndex))
      }

      const totalDuration = INITIAL_HOLD + transitionCount * TRANSITION_DURATION + Math.max(transitionCount - 1, 0) * STEP_HOLD + END_HOLD

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: showcase,
          start: () => (window.innerHeight < 700 ? 'top 84px' : 'center center'),
          end: () => `+=${transitionCount * Math.min(window.innerHeight * 0.95, 860)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: measureMetrics,
          onRefresh: () => {
            const currentTime = timeline.time()
            if (currentTime <= INITIAL_HOLD && detailPanels[0]) {
              gsap.set(detailPanels[0], { height: detailHeights[0] })
              headings.forEach((heading, index) => {
                gsap.set(heading, {
                  paddingTop: baseHeadingPaddingY[index],
                  paddingBottom: baseHeadingPaddingY[index],
                })
                const title = headingTitles[index]
                if (title) gsap.set(title, { fontSize: baseHeadingFontSizes[index] })
              })
            }
            syncActiveIndex(currentTime)
          },
        },
        onUpdate: () => syncActiveIndex(timeline.time()),
      })

      // Subtle opening settle hold so Project 01 rests cleanly before stacking begins.
      timeline.to({}, { duration: INITIAL_HOLD }, 0)

      for (let step = 0; step < transitionCount; step++) {
        const startTime = INITIAL_HOLD + step * STEP_STRIDE
        const nextStep = step + 1

        // Coordinated card stacking: incoming card glides up over previous while all layers shift smoothly.
        cards.forEach((card, cardIndex) => {
          const fromPose = getCardPose(cardIndex, step)
          const toPose = getCardPose(cardIndex, nextStep)

          if (
            fromPose.yPercent === toPose.yPercent &&
            fromPose.y === toPose.y &&
            fromPose.scale === toPose.scale &&
            fromPose.scrim === toPose.scrim
          ) {
            return
          }

          timeline.to(
            card,
            {
              yPercent: toPose.yPercent,
              y: toPose.y,
              scale: toPose.scale,
              duration: TRANSITION_DURATION,
              ease: 'power2.inOut',
              force3D: true,
            },
            startTime,
          )

          const scrim = scrims[cardIndex]
          if (scrim && fromPose.scrim !== toPose.scrim) {
            timeline.to(
              scrim,
              {
                opacity: toPose.scrim,
                duration: TRANSITION_DURATION,
                ease: 'power2.inOut',
              },
              startTime,
            )
          }
        })

        // Smooth accordion collapse of previous project details.
        const exitingPanel = detailPanels[step]
        if (exitingPanel) {
          timeline.fromTo(
            exitingPanel,
            { height: () => detailHeights[step], autoAlpha: 1, y: 0 },
            {
              height: 0,
              autoAlpha: 0,
              y: -6,
              duration: 0.44,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            startTime,
          )
        }

        // Minimize finished project title smoothly so the active project content has full room.
        const exitingHeading = headings[step]
        const exitingTitle = headingTitles[step]
        if (exitingHeading) {
          timeline.fromTo(
            exitingHeading,
            {
              paddingTop: () => baseHeadingPaddingY[step],
              paddingBottom: () => baseHeadingPaddingY[step],
              opacity: 1,
            },
            {
              paddingTop: minimizedPaddingY,
              paddingBottom: minimizedPaddingY,
              opacity: 0.65,
              duration: 0.44,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            startTime,
          )
        }
        if (exitingTitle) {
          timeline.fromTo(
            exitingTitle,
            { fontSize: () => baseHeadingFontSizes[step] },
            {
              fontSize: minimizedFontSize,
              duration: 0.44,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            startTime,
          )
        }

        // Smooth accordion expansion of incoming project details as its card reaches the foreground.
        const enteringPanel = detailPanels[nextStep]
        if (enteringPanel) {
          timeline.fromTo(
            enteringPanel,
            { height: 0, autoAlpha: 0, y: 10 },
            {
              height: () => detailHeights[nextStep],
              autoAlpha: 1,
              y: 0,
              duration: 0.52,
              ease: 'power2.out',
              immediateRender: false,
            },
            startTime + 0.46,
          )
        }
      }

      // Brief settle hold on the final stacked card before releasing the pin to Engineering Notes.
      timeline.to({}, { duration: END_HOLD }, totalDuration - END_HOLD)

      const fontsReady = document.fonts?.ready
      let cancelled = false
      if (fontsReady) {
        fontsReady.then(() => {
          if (cancelled) return
          measureMetrics()
          ScrollTrigger.refresh()
        })
      }

      return () => {
        cancelled = true
        timeline.scrollTrigger?.kill()
        timeline.kill()
        gsap.set(
          [...cards, ...detailPanels, ...headings, ...headingTitles.filter(Boolean), ...scrims.filter(Boolean)],
          { clearProps: 'transform,opacity,visibility,height,zIndex,paddingTop,paddingBottom,fontSize' },
        )
      }
    })

    return () => media.revert()
  }, [])

  return (
    <section id="work" className="selected-work section-shell">
      <header className="section-header" data-reveal>
        <span className="section-index">/ 02</span>
        <h2>Selected<br />Work</h2>
        <p>Selected case studies across systems, interfaces and machine learning.</p>
      </header>

      <div className="work-showcase" ref={showcaseRef} style={showcaseStyle}>
        <div className="work-visual" aria-label="Selected project images">
          {projects.map((project, index) => (
            <figure
              className="work-image"
              key={project.id}
              style={{ zIndex: index + 1 }}
              aria-hidden={index !== activeIndex}
            >
              <img src={project.image} alt={project.imageAlt} />
              <div className="work-image-scrim" aria-hidden="true" />
              <figcaption>
                <span>{project.number} / {project.category}</span>
                <strong>{project.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="work-project-list" aria-label="Projects">
          {projects.map((project, index) => {
            const isActive = index === activeIndex
            const isPast = index < activeIndex
            const stateClass = isActive ? ' is-active' : isPast ? ' is-past' : ''
            return (
              <article className={`work-project${stateClass}`} key={project.id}>
                <div className="work-project-heading">
                  <span>{project.number}</span>
                  <h3>{project.title}</h3>
                </div>
                <div className="work-project-details" aria-hidden={!isActive}>
                  <div className="work-project-details-inner">
                    <ProjectDetails project={project} />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <div className="work-mobile-list">
        {projects.map((project) => (
          <article className="work-mobile-project" key={project.id}>
            <figure className="work-mobile-image">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <figcaption>{project.number} / {project.category}</figcaption>
            </figure>
            <div className="work-mobile-heading">
              <span>{project.number}</span>
              <h3>{project.title}</h3>
            </div>
            <ProjectDetails project={project} />
          </article>
        ))}
      </div>
    </section>
  )
}
