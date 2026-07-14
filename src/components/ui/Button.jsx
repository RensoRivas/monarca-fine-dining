import React from 'react'
import styles from './Button.module.css'

export default function Button({ as: Component = 'button', children, variant = 'primary', ...props }) {
  return (
    <Component className={`${styles.button} ${styles[variant]}`} {...props}>
      {children}
    </Component>
  )
}
