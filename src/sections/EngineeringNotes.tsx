import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { notes } from '../data/notes'
import type { Note } from '../types'

gsap.registerPlugin(ScrollTrigger)

export function EngineeringNotes() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLSpanElement>(null)
  const hoverCloseTimerRef = useRef<number | null>(null)
  const scrollLockProgressRef = useRef<number | null>(null)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredNumber, setHoveredNumber] = useState<string | null>(null)
  const [selectedNumber, setSelectedNumber] = useState<string | null>(null)

  const expandedNumber = selectedNumber ?? hoveredNumber
  const expandedNote: Note | undefined = expandedNumber
    ? notes.find((note) => note.number === expandedNumber)
    : undefined

  const clearHoverTimer = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current)
      hoverCloseTimerRef.current = null
    }
  }, [])

  const closeExpanded = useCallback(() => {
    clearHoverTimer()
    setHoveredNumber(null)
    setSelectedNumber(null)
  }, [clearHoverTimer])

  useEffect(() => {
    return () => clearHoverTimer()
  }, [clearHoverTimer])

  useEffect(() => {
    if (!expandedNumber) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeExpanded()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expandedNumber, closeExpanded])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const progressBar = progressBarRef.current
    if (!section || !viewport || !track || notes.length === 0) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      gsap.set(track, { x: 0, force3D: true })
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0 })
      }

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => {
            const distance = getScrollDistance()
            return `+=${distance > 0 ? Math.max(Math.round(distance * 1.35), 520) : 1}`
          },
          pin: true,
          pinSpacing: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBar) {
              gsap.set(progressBar, { scaleX: self.progress })
            }
            const nextIndex = Math.min(
              notes.length - 1,
              Math.max(0, Math.round(self.progress * (notes.length - 1))),
            )
            setActiveIndex((current) => (current === nextIndex ? current : nextIndex))

            // Dismiss transient hover preview if the user scrolls horizontally through the track.
            if (
              scrollLockProgressRef.current !== null &&
              Math.abs(self.progress - scrollLockProgressRef.current) > 0.015
            ) {
              scrollLockProgressRef.current = null
              clearHoverTimer()
              setHoveredNumber(null)
            }
          },
        },
      })

      scrollTriggerRef.current = tween.scrollTrigger ?? null

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })
      resizeObserver.observe(viewport)
      resizeObserver.observe(track)

      const fontsReady = document.fonts?.ready
      let cancelled = false
      if (fontsReady) {
        fontsReady.then(() => {
          if (!cancelled) ScrollTrigger.refresh()
        })
      }

      return () => {
        cancelled = true
        resizeObserver.disconnect()
        scrollTriggerRef.current = null
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { clearProps: 'transform' })
        if (progressBar) {
          gsap.set(progressBar, { clearProps: 'transform' })
        }
      }
    })

    return () => media.revert()
  }, [clearHoverTimer])

  const handleCardPointerEnter = (number: string, pointerType: string) => {
    if (pointerType !== 'mouse' || selectedNumber) return
    clearHoverTimer()
    setHoveredNumber(number)
    // Snapshot current horizontal progress so tiny jitter doesn't dismiss immediately.
    scrollLockProgressRef.current = scrollTriggerRef.current ? scrollTriggerRef.current.progress : null
  }

  const handleCardPointerLeave = (pointerType: string) => {
    if (pointerType !== 'mouse' || selectedNumber) return
    clearHoverTimer()
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setHoveredNumber(null)
      scrollLockProgressRef.current = null
    }, 90)
  }

  const handleOverlayPointerEnter = (pointerType: string) => {
    if (pointerType !== 'mouse') return
    clearHoverTimer()
  }

  const handleOverlayPointerLeave = (pointerType: string) => {
    if (pointerType !== 'mouse' || selectedNumber) return
    clearHoverTimer()
    hoverCloseTimerRef.current = window.setTimeout(() => {
      setHoveredNumber(null)
      scrollLockProgressRef.current = null
    }, 90)
  }

  const handleOverlayClick = (event: MouseEvent<HTMLElement>, number: string) => {
    const target = event.target as HTMLElement
    if (target.closest('a, button')) return
    clearHoverTimer()
    setHoveredNumber(null)
    scrollLockProgressRef.current = null
    setSelectedNumber(number)
  }

  const handleCardClick = (number: string) => {
    clearHoverTimer()
    setHoveredNumber(null)
    scrollLockProgressRef.current = null
    setSelectedNumber((current) => (current === number ? null : number))
  }

  const activeDisplayNumber = String(activeIndex + 1).padStart(3, '0')
  const totalDisplayNumber = String(notes.length).padStart(3, '0')

  return (
    <section
      id="engineering-notes"
      className={`engineering-notes${expandedNote ? ' has-expanded-note' : ''}`}
      ref={sectionRef}
    >
      <div className="notes-header-wrap section-shell">
        <header className="section-header section-header--inline notes-header" data-reveal>
          <span className="section-index">/ 03</span>
          <h2>Engineering<br />Notes</h2>
          <p>A technical journal of experiments and architectural decisions.</p>
        </header>
      </div>

      <div className="notes-viewport" ref={viewportRef}>
        <div className="notes-track" ref={trackRef} aria-label="Engineering notes">
          {notes.map((note) => {
            const isExpanded = expandedNote?.number === note.number
            return (
              <button
                type="button"
                className={`note-panel${isExpanded ? ' is-expanded' : ''}`}
                key={note.number}
                onPointerEnter={(event) => handleCardPointerEnter(note.number, event.pointerType)}
                onPointerLeave={(event) => handleCardPointerLeave(event.pointerType)}
                onClick={() => handleCardClick(note.number)}
                aria-expanded={isExpanded}
                aria-controls={`note-expanded-${note.number}`}
              >
                <div className="note-panel-top">
                  <span className="note-number">{note.number}</span>
                  <span className="note-category">{note.category}</span>
                </div>

                <div className="note-panel-body">
                  <h3>{note.title}</h3>
                  <p>{note.summary}</p>
                </div>

                <div className="note-panel-meta">
                  <span>{note.date}</span>
                  <span>{note.readingTime}</span>
                  <span className="note-panel-action">
                    Expand <ArrowUpRight size={16} />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="notes-footer section-shell">
        <span className="notes-hint">Scroll vertically to browse notes</span>
        <div className="notes-progress" aria-hidden="true">
          <span className="notes-progress-bar" ref={progressBarRef} />
        </div>
        <span className="notes-counter">
          {activeDisplayNumber} / {totalDisplayNumber}
        </span>
      </div>

      {expandedNote && (
        <div
          className="note-expanded-backdrop"
          onClick={closeExpanded}
          aria-hidden="true"
        />
      )}

      {expandedNote && (
        <article
          id={`note-expanded-${expandedNote.number}`}
          className="note-expanded-panel"
          role="dialog"
          aria-modal="false"
          aria-label={expandedNote.title}
          onPointerEnter={(event) => handleOverlayPointerEnter(event.pointerType)}
          onPointerLeave={(event) => handleOverlayPointerLeave(event.pointerType)}
          onClick={(event) => handleOverlayClick(event, expandedNote.number)}
        >
          <div className="note-expanded-top">
            <div className="note-expanded-eyebrow">
              <span className="note-number">{expandedNote.number}</span>
              <span className="note-category">{expandedNote.category}</span>
            </div>
            <button
              type="button"
              className="note-expanded-close"
              onClick={closeExpanded}
              aria-label="Close note preview"
            >
              Close <X size={16} />
            </button>
          </div>

          <div className="note-expanded-body">
            <h3>{expandedNote.title}</h3>
            <p>{expandedNote.summary}</p>
          </div>

          <div className="note-expanded-footer">
            <dl className="note-expanded-meta">
              <div>
                <dt>Index</dt>
                <dd>{expandedNote.number}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{expandedNote.category}</dd>
              </div>
              <div>
                <dt>Published</dt>
                <dd>{expandedNote.date}</dd>
              </div>
              <div>
                <dt>Reading time</dt>
                <dd>{expandedNote.readingTime}</dd>
              </div>
            </dl>
            <a className="note-expanded-link" href={expandedNote.href} onClick={closeExpanded}>
              Open note <ArrowUpRight size={18} />
            </a>
          </div>
        </article>
      )}
    </section>
  )
}
