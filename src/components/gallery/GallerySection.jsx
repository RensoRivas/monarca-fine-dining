import React from 'react'
import styles from './GallerySection.module.css'
import restaurantInterior from '../../assets/images/gallery/restaurant-interior.jpg'
import winePour from '../../assets/images/gallery/wine-pour.jpg'
import privateTable from '../../assets/images/gallery/private-table.jpg'
import diningExperience from '../../assets/images/gallery/dining-experience.jpg'

export default function GallerySection() {
  return (
    <section
      className={styles.section}
      id="gallery"
      aria-label="Monarca restaurant gallery"
    >
      <div className={styles.gallery}>
        <figure className={`${styles.figure} ${styles.interior}`}>
          <img
            src={restaurantInterior}
            alt="Elegant dining room at Monarca restaurant"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className={styles.centerColumn}>
          <figure className={`${styles.figure} ${styles.wine}`}>
            <img
              src={winePour}
              alt="Red wine being poured into a glass"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className={`${styles.figure} ${styles.privateTable}`}>
            <img
              src={privateTable}
              alt="Private dining table prepared for guests"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>

        <figure className={`${styles.figure} ${styles.experience}`}>
          <img
            src={diningExperience}
            alt="Guests enjoying an intimate dinner at Monarca"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}
