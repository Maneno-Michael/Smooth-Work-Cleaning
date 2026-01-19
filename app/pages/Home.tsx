import React from 'react'
import { Hero } from '../components/sections/Hero'
import { ServicesPreview } from '../components/sections/ServicesPreview'
import { HowItWorks } from '../components/sections/HowItWorks'
import { Benefits } from '../components/sections/Benefits'
import { Stats } from '../components/sections/Stats'
import { Testimonials } from '../components/sections/Testimonials'
import { CTABanner } from '../components/sections/CTABanner'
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
