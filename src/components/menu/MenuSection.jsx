import React from 'react'
import styles from './MenuSection.module.css'
import DishCard from './DishCard'
import menuData from '../../data/menu'
import Button from '../ui/Button'

export default function MenuSection() {
  const downloadMenu = () => {
    const menuContent = menuData
      .map(
        (dish) =>
          `${dish.name} — ${dish.currency}${dish.price}\n${dish.description}`,
      )
      .join('\n\n')
    const file = new Blob([`MONARCA — SEASONAL MENU\n\n${menuContent}`], { type: 'text/plain' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')

    link.href = url
    link.download = 'monarca-seasonal-menu.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section className={styles.section} id="menu">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>Seasonal Symphony</h2>
          <p className={styles.subtitle}>
            A curated exploration of local terroir, reimagined through the lens of avant-garde
            technique.
          </p>
        </header>

        <div className={styles.grid}>
          {menuData.slice(0, 9).map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <Button variant="secondary" onClick={downloadMenu}>Download Full Menu</Button>
        </div>
      </div>
    </section>
  )
}
