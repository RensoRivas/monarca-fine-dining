import React, { useEffect, useState } from 'react'
import styles from './Header.module.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#top" aria-label="Monarca, home" onClick={closeMenu}>
          MONARCA
        </a>

        <button
          className={`${styles.menuToggle} ${isMenuOpen ? styles.menuToggleOpen : ''}`}
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((currentState) => !currentState)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="#menu" onClick={closeMenu}>The Menu</a>
          <a href="#experience" onClick={closeMenu}>The Experience</a>
          <a href="#gallery" onClick={closeMenu}>Private Events</a>
          <a href="#reservations" className={styles.active} onClick={closeMenu}>
            Reservations
          </a>
          <a className={styles.mobileCta} href="#reservations" onClick={closeMenu}>
            Book a Table
          </a>
        </nav>
        <a className={styles.cta} href="#reservations">
          Book a Table
        </a>
      </div>
    </header>
  )
}
