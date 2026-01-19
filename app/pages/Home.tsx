import React from 'react'
import { Hero } from '../sections/Hero'
import { ServicesPreview } from '../sections/ServicesPreview'
import { HowItWorks } from '../sections/HowItWorks'
import { Benefits } from '../sections/Benefits'
import { Stats } from '../sections/Stats'
import { Testimonials } from '../sections/Testimonials'
import { CTABanner } from '../sections/CTABanner'
export function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <HowItWorks />
      <Benefits />
      <Stats />
      <Testimonials />
      <CTABanner />
    </>
  )
}
