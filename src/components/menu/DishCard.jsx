import React from 'react'
import styles from './DishCard.module.css'

export default function DishCard({ dish }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <img
          src={dish.image}
          alt={dish.name}
          className={styles.image}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.body}>
        <div className={styles.row}>
          <h3 className={styles.name}>{dish.name}</h3>
          <div className={styles.price}>{dish.currency}{dish.price}</div>
        </div>
        <p className={styles.desc}>{dish.description}</p>
      </div>
    </article>
  )
}
