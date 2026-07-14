import React from 'react'
import styles from './ChefSection.module.css'
import chefPortrait from '../../assets/images/chef/danillo-herrera.jpg'

const STATS = [
  { value: '15+', label: 'Years of Experience' },
  { value: '2014', label: 'Culinary Journey' },
  { value: '32', label: 'Signature Dishes' },
]

export default function ChefSection() {
  return (
    <section className={styles.section} id="chef">
      <div className={styles.container}>
        <figure className={styles.portrait}>
          <img
            className={styles.image}
            src={chefPortrait}
            alt="Chef Danillo Herrera standing in Monarca's professional kitchen"
            loading="lazy"
            decoding="async"
          />
          <div className={styles.imageGradient} aria-hidden="true" />
          <figcaption className={styles.caption}>
            <strong>Danillo Herrera</strong>
            <span>Executive Chef</span>
          </figcaption>
        </figure>

        <div className={styles.content}>
          <p className={styles.eyebrow}>The Chef</p>
          <h2 className={styles.title}>
            Crafting Culinary
            <br />
            <em>Poetry</em>
          </h2>
          <div className={styles.copy}>
            <p>
              For Chef Danillo Herrera, cooking is an act of storytelling. Inspired by Peruvian
              biodiversity and refined through international culinary techniques, he combines
              precision, creativity, and simplicity to create an unforgettable fine dining
              experience at Monarca.
            </p>
            <p>
              &ldquo;Every ingredient has a purpose, every flavor tells a story, and every plate
              should leave a lasting memory.&rdquo; This philosophy defines the culinary identity of
              Monarca and reflects Chef Danillo Herrera&apos;s passion for excellence.
            </p>
          </div>

          <dl className={styles.stats}>
            {STATS.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
