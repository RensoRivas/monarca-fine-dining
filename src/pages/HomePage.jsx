import React from 'react'
import HeroSection from '../components/hero/HeroSection'
import AboutSection from '../components/about/AboutSection'
import MenuSection from '../components/menu/MenuSection'
import ChefSection from '../components/chef/ChefSection'
import GallerySection from '../components/gallery/GallerySection'
import TestimonialSection from '../components/testimonials/TestimonialSection'
import ReservationSection from '../components/reservation/ReservationSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <ChefSection />
      <GallerySection />
      <TestimonialSection />
      <ReservationSection />
    </>
  )
}
