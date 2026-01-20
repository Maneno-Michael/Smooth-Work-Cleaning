'use client'

import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link';
import { motion } from 'framer-motion'
import { Shirt, Layers, Wind, Briefcase, Check } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { CTABanner } from '../sections/CTABanner'
const detailedServices = [
  {
    icon: <Shirt className="h-10 w-10 text-primary-500" />,
    title: 'Wash & Fold',
    price: '$1.50 / lb',
    description:
      'Our most popular service. Perfect for everyday clothes, towels, and sheets.',
    features: [
      'Sorted by color and fabric type',
      'Premium eco-friendly detergents',
      'Dried at appropriate temperatures',
      'Neatly folded and packed',
      'Socks paired',
    ],
  },
  {
    icon: <Layers className="h-10 w-10 text-secondary-500" />,
    title: 'Dry Cleaning',
    price: 'From $8.00 / item',
    description:
      'Expert care for your delicate garments that require special attention.',
    features: [
      'Eco-friendly solvents',
      'Stain treatment included',
      'Hand finishing',
      'Minor repairs included',
      'Preservation packaging available',
    ],
  },
  {
    icon: <Wind className="h-10 w-10 text-accent-500" />,
    title: 'Ironing & Pressing',
    price: 'From $3.00 / item',
    description: 'Get that crisp, professional look without lifting a finger.',
    features: [
      'Hand pressing',
      'Starch options available',
      'Hanger or folded options',
      'Collar stays replaced',
      'Perfect for business shirts',
    ],
  },
  {
    icon: <Briefcase className="h-10 w-10 text-primary-600" />,
    title: 'Commercial Laundry',
    price: 'Custom Pricing',
    description:
      'Reliable laundry solutions for businesses, spas, gyms, and hotels.',
    features: [
      'Volume discounts',
      'Scheduled pickups',
      'Dedicated account manager',
      'Specialized linen care',
      'Net-30 payment terms',
    ],
  },
]
export function Services() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.1,
            }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            From everyday wash & fold to delicate dry cleaning, we treat your
            clothes with the care they deserve.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {detailedServices.map((service, index) => (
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
            >
              <Card className="h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-gray-50 p-4 rounded-2xl">
                    {service.icon}
                  </div>
                  <div className="text-lg font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {service.price}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-8">{service.description}</p>

                <div className="space-y-3 mb-8 flex-grow">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-gray-700">
                      <Check className="h-5 w-5 text-green-500 mr-3 shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link href="/booking" className="block">
                  <Button className="w-full">Book {service.title}</Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <CTABanner />
    </div>
  )
}
