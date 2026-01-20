'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, Wallet, Leaf } from 'lucide-react'
const benefits = [
  {
    icon: <Clock className="h-10 w-10 text-primary-500" />,
    title: 'Fast Turnaround',
    description:
      'Standard 24-48 hour delivery. Same-day rush service available for when you need it now.',
  },
  {
    icon: <Wallet className="h-10 w-10 text-secondary-500" />,
    title: 'Affordable Pricing',
    description:
      'Transparent pricing by the pound or item. No hidden fees or surprise charges.',
  },
  {
    icon: <Leaf className="h-10 w-10 text-accent-500" />,
    title: 'Eco-Friendly',
    description:
      'We use premium, hypoallergenic, and eco-friendly detergents that are tough on stains but gentle on skin.',
  },
]
export function Benefits() {
  return (
    <section className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose FreshLaundry?
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              We're not just a laundry service; we're your partner in reclaiming
              your time. Experience the difference of professional care and
              convenience.
            </p>

            <div className="space-y-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="shrink-0 mr-4 bg-white p-3 rounded-xl shadow-sm">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1517677208171-0bc12dd9743c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Happy woman holding fresh laundry"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-2xl font-bold mb-2">
                    "Best decision I ever made!"
                  </p>
                  <p className="opacity-90">Reclaim 4+ hours of your week</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
