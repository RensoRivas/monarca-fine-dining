import React, { useEffect, useState } from 'react'
import styles from './Footer.module.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [isSuccessful, setIsSuccessful] = useState(false)

  useEffect(() => {
    if (!isSuccessful) return undefined

    const timer = window.setTimeout(() => setIsSuccessful(false), 5000)
    return () => window.clearTimeout(timer)
  }, [isSuccessful])

  const handleEmailChange = (event) => {
    setEmail(event.target.value)
    setError('')
    setIsSuccessful(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedEmail = email.trim()

    if (!normalizedEmail) {
      setError('Please enter your email address.')
      setIsSuccessful(false)
      return
    }

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setError('Please enter a valid email address.')
      setIsSuccessful(false)
      return
    }

    setEmail('')
    setError('')
    setIsSuccessful(true)
  }

  const preventPlaceholderNavigation = (event) => event.preventDefault()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <section className={styles.brandColumn} aria-labelledby="footer-brand">
            <h2 className={styles.brand} id="footer-brand">
              MONARCA
            </h2>
            <p className={styles.description}>
              Where culinary innovation meets timeless elegance. A journey through the seasons.
            </p>
            <nav className={styles.socialLinks} aria-label="Social media">
              <a href="#" onClick={preventPlaceholderNavigation}>
                Instagram
              </a>
              <a href="#" onClick={preventPlaceholderNavigation}>
                Facebook
              </a>
            </nav>
          </section>

          <section className={styles.hoursColumn} aria-labelledby="footer-hours">
            <h2 className={styles.heading} id="footer-hours">
              Hours &amp; Location
            </h2>
            <p>
              Tuesday — Saturday
              <br />
              18:00 — 23:00
            </p>
            <address>
              124 Elite Avenue, Gastronomy District
              <br />
              Paris, FR 75008
            </address>
          </section>

          <section className={styles.newsletterColumn} aria-labelledby="footer-newsletter">
            <h2 className={styles.heading} id="footer-newsletter">
              Newsletter
            </h2>
            <p>Join our circle for exclusive seasonal reveals.</p>
            <form
              className={styles.newsletterForm}
              aria-label="Newsletter subscription"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className={styles.formRow}>
                <label className={styles.srOnly} htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  placeholder="Email"
                  autoComplete="email"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : undefined}
                  onChange={handleEmailChange}
                />
                <button type="submit">Join</button>
              </div>
              {error && (
                <p className={styles.error} id="newsletter-error" role="alert">
                  {error}
                </p>
              )}
              {isSuccessful && (
                <p className={styles.success} role="status">
                  Thank you for joining the Monarca newsletter.
                </p>
              )}
            </form>
            <nav className={styles.secondaryLinks} aria-label="Company links">
              <a href="#" onClick={preventPlaceholderNavigation}>
                Careers
              </a>
              <a href="#" onClick={preventPlaceholderNavigation}>
                Press
              </a>
              <a href="#" onClick={preventPlaceholderNavigation}>
                Contact
              </a>
            </nav>
          </section>
        </div>

        <div className={styles.copyright}>
          <p>© 2026 Monarca Fine Dining. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
