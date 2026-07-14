import React, { useEffect, useRef, useState } from 'react'
import styles from './ReservationSection.module.css'

const INITIAL_FORM = {
  fullName: '',
  email: '',
  date: '',
  partySize: '2',
  specialRequests: '',
}

const PARTY_SIZES = Array.from({ length: 8 }, (_, index) => String(index + 1))
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function formatLocalDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function getReservationDateRange() {
  const today = new Date()
  const latestDate = new Date(today)
  latestDate.setDate(latestDate.getDate() + 60)

  return {
    minDate: formatLocalDate(today),
    maxDate: formatLocalDate(latestDate),
  }
}

function validateForm(form, minDate, maxDate) {
  const errors = {}

  if (!form.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!form.date) {
    errors.date = 'Please select a reservation date.'
  } else if (form.date < minDate || form.date > maxDate) {
    errors.date = 'Please choose a date within the next 60 days.'
  }

  if (!PARTY_SIZES.includes(form.partySize)) {
    errors.partySize = 'Please select a valid party size.'
  }

  return errors
}

export default function ReservationSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isSuccessful, setIsSuccessful] = useState(false)
  const fullNameRef = useRef(null)
  const emailRef = useRef(null)
  const dateRef = useRef(null)
  const partySizeRef = useRef(null)
  const { minDate, maxDate } = getReservationDateRange()

  useEffect(() => {
    if (!isSuccessful) return undefined

    const timer = window.setTimeout(() => setIsSuccessful(false), 6000)
    return () => window.clearTimeout(timer)
  }, [isSuccessful])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: undefined }))
    setIsSuccessful(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm(form, minDate, maxDate)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0]
      const fieldRefs = {
        fullName: fullNameRef,
        email: emailRef,
        date: dateRef,
        partySize: partySizeRef,
      }

      fieldRefs[firstInvalidField]?.current?.focus()
      return
    }

    setForm(INITIAL_FORM)
    setIsSuccessful(true)
  }

  const fieldAccessibility = (name) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section className={styles.section} id="reservations" aria-labelledby="reservation-title">
      <div className={styles.card}>
        <header className={styles.header}>
          <h2 className={styles.title} id="reservation-title">
            Reserve Your Table
          </h2>
          <p className={styles.subtitle}>Reservations are open up to 60 days in advance.</p>
        </header>

        {isSuccessful && (
          <p className={styles.success} role="status">
            Your table request has been received. We will contact you shortly.
          </p>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              ref={fullNameRef}
              type="text"
              name="fullName"
              value={form.fullName}
              placeholder="Enter your name"
              autoComplete="name"
              required
              onChange={handleChange}
              {...fieldAccessibility('fullName')}
            />
            {errors.fullName && (
              <p className={styles.error} id="fullName-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              ref={emailRef}
              type="email"
              name="email"
              value={form.email}
              placeholder="your@email.com"
              autoComplete="email"
              required
              onChange={handleChange}
              {...fieldAccessibility('email')}
            />
            {errors.email && (
              <p className={styles.error} id="email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="date">Date</label>
            <input
              id="date"
              ref={dateRef}
              type="date"
              name="date"
              value={form.date}
              min={minDate}
              max={maxDate}
              required
              onChange={handleChange}
              {...fieldAccessibility('date')}
            />
            {errors.date && (
              <p className={styles.error} id="date-error" role="alert">
                {errors.date}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="partySize">Party Size</label>
            <select
              id="partySize"
              ref={partySizeRef}
              name="partySize"
              value={form.partySize}
              required
              onChange={handleChange}
              {...fieldAccessibility('partySize')}
            >
              {PARTY_SIZES.map((size) => (
                <option value={size} key={size}>
                  {size} {size === '1' ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
            {errors.partySize && (
              <p className={styles.error} id="partySize-error" role="alert">
                {errors.partySize}
              </p>
            )}
          </div>

          <div className={`${styles.field} ${styles.fullWidth}`}>
            <label htmlFor="specialRequests">Special Requests</label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              value={form.specialRequests}
              placeholder="Dietary requirements, celebrations, etc."
              rows="4"
              onChange={handleChange}
            />
          </div>

          <div className={`${styles.actions} ${styles.fullWidth}`}>
            <button type="submit">Book a Table</button>
          </div>
        </form>
      </div>
    </section>
  )
}
