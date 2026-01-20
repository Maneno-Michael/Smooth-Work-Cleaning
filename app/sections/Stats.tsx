'use client'

import React from 'react'
import { motion } from 'framer-motion'
const stats = [
  {
    value: '15+',
    label: 'Years of Service',
  },
  {
    value: '10k+',
    label: 'Happy Customers',
  },
  {
    value: '50k+',
    label: 'Loads Cleaned',
  },
  {
    value: '4.9',
    label: 'Average Rating',
  },
]
export function Stats() {
  return (
    <section className="py-16 bg-primary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-primary-100 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
