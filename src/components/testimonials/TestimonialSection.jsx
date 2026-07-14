import React, { useEffect, useState } from 'react'
import testimonials from '../../data/testimonials'
import styles from './TestimonialSection.module.css'

const AUTOPLAY_DELAY = 5000

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [timerVersion, setTimerVersion] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const activeTestimonial = testimonials[activeIndex]

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches)

    updateMotionPreference()
    mediaQuery.addEventListener('change', updateMotionPreference)

    return () => mediaQuery.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % testimonials.length)
    }, AUTOPLAY_DELAY)

    return () => window.clearInterval(timer)
  }, [activeIndex, timerVersion, isPaused, prefersReducedMotion])

  const showTestimonial = (index) => {
    setActiveIndex(index)
    setTimerVersion((currentVersion) => currentVersion + 1)
  }

  return (
    <section
      className={styles.section}
      id="testimonials"
      aria-label="Guest and press testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false)
      }}
    >
      <div className={styles.container}>
        <div className={styles.quoteMark} aria-hidden="true">
          &ldquo;
        </div>

        <blockquote
          className={styles.testimonial}
          key={activeTestimonial.id}
          aria-live="polite"
        >
          <p>&ldquo;{activeTestimonial.quote}&rdquo;</p>
          <footer className={styles.attribution}>
            <span aria-hidden="true" />
            <cite>{activeTestimonial.source}</cite>
          </footer>
        </blockquote>

        <div className={styles.indicators} aria-label="Choose a testimonial">
          {testimonials.map((testimonial, index) => {
            const isActive = index === activeIndex

            return (
              <button
                className={styles.indicator}
                type="button"
                key={testimonial.id}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => showTestimonial(index)}
              >
                <span aria-hidden="true" />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
