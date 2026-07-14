import React from 'react'
import styles from './HeroSection.module.css'
import Button from '../ui/Button'

export default function HeroSection() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.content}>
        <p className={styles.lead}>EPICUREAN EXCELLENCE</p>
        <h1 className={styles.title}>Monarca</h1>
        <div className={styles.ctas}>
          <Button as="a" href="#reservations">Reserve a Table</Button>
          <Button as="a" variant="secondary" href="#menu">
            Explore the Menu
          </Button>
        </div>
      </div>
      <a className={styles.scrollCue} href="#menu" aria-label="Continue to the menu">
        <span aria-hidden="true" />
      </a>
    </section>
  )
}
