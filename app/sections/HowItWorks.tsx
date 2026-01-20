'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Truck, Sparkles, Home } from 'lucide-react'
const steps = [
  {
    icon: <Calendar className="h-6 w-6 text-white" />,
    title: 'Schedule',
    description: 'Book a pickup time online in under 60 seconds.',
    color: 'bg-primary-500',
  },
  {
    icon: <Truck className="h-6 w-6 text-white" />,
    title: 'Pickup',
    description: 'Our driver collects your laundry from your doorstep.',
    color: 'bg-secondary-500',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-white" />,
    title: 'Clean',
    description: 'We wash, dry, and fold your clothes with expert care.',
    color: 'bg-accent-500',
  },
  {
    icon: <Home className="h-6 w-6 text-white" />,
    title: 'Deliver',
    description: 'Fresh, clean laundry returned within 24-48 hours.',
    color: 'bg-primary-600',
  },
]
export function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600">
            Laundry day has never been easier. Just a few clicks and we handle
            the rest.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gray-100 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="relative flex flex-col items-center text-center"
              >
                <div
                  className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center shadow-lg mb-6 z-10`}
                >
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>

                {/* Step Number Badge */}
                <div className="absolute top-0 right-1/2 translate-x-10 -translate-y-2 bg-white border border-gray-100 shadow-sm w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-gray-400">
                  {index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
