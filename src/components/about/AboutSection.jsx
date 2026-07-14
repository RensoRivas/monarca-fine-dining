import React from 'react'
import styles from './AboutSection.module.css'
import chefPlating from '../../assets/images/about/chef-plating.jpg'

export default function AboutSection() {
  return (
    <section className={styles.about} id="experience">
      <div className={styles.container}>
        <div className={styles.textBlock}>
          <h2 className={styles.title}>
            A Legacy of <em>Refinement</em>
          </h2>
          <p className={styles.lead}>
            Founded on the principles of sun-baked simplicity and disciplined minimalism, Monarca
            represents the pinnacle of modern gastronomy. Our culinary philosophy centers on the
            purity of ingredients.
          </p>
          <p className={styles.lead}>
            Through the seasons, our kitchen celebrates the dialogue between land and sea, honoring
            time-honored techniques while embracing a distinctly contemporary vision. Every plate
            is composed with restraint, intention, and a deep respect for the people and places
            behind each ingredient.
          </p>
          <div className={styles.signature}>
            <span className={styles.signatureLine} aria-hidden="true" />
            <p>Chef de Cuisine, Sofia Valla</p>
          </div>
        </div>
        <div className={styles.imageBlock}>
          <img
            className={styles.image}
            src={chefPlating}
            alt="Chef carefully plating a dish in the Monarca kitchen"
            loading="lazy"
            decoding="async"
          />
          <div className={styles.michelinCard} aria-label="Three Michelin stars, Michelin Guide">
            <strong>3★</strong>
            <span>MICHELIN GUIDE</span>
          </div>
        </div>
      </div>
    </section>
  )
}
