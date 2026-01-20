'use client'

import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Shirt, Layers, Wind, ArrowRight } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
const services = [
  {
    icon: <Shirt className="h-8 w-8 text-primary-500" />,
    title: 'Wash & Fold',
    description:
      'Your everyday laundry, perfectly washed, dried, and neatly folded. Ready to be put away.',
    price: 'From $1.50/lb',
    delay: 0.1,
  },
  {
    icon: <Layers className="h-8 w-8 text-secondary-500" />,
    title: 'Dry Cleaning',
    description:
      'Professional care for your delicate garments, suits, dresses, and special fabrics.',
    price: 'From $8.00/item',
    delay: 0.2,
  },
  {
    icon: <Wind className="h-8 w-8 text-accent-500" />,
    title: 'Ironing & Pressing',
    description:
      'Crisp, wrinkle-free clothes. Perfect for shirts, trousers, and bed linen.',
    price: 'From $3.00/item',
    delay: 0.3,
  },
]
export function ServicesPreview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Premium Laundry Services
          </h2>
          <p className="text-lg text-gray-600">
            We offer a complete range of laundry services to meet all your
            needs. Quality cleaning delivered with care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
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
                delay: service.delay,
              }}
            >
              <Card hover className="h-full flex flex-col">
                <div className="mb-6 bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                  <span className="font-semibold text-primary-600">
                    {service.price}
                  </span>
                  <Link
                    href="/services"
                    className="text-sm font-medium text-gray-500 hover:text-primary-500 flex items-center transition-colors"
                  >
                    Learn more <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services">
            <Button variant="outline" size="lg">
              View All Services & Pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
