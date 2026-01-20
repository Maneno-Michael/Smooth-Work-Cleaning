'use client' 

import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '../components/ui/Button'
import { ArrowRight, CheckCircle } from 'lucide-react'
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-20 lg:pb-28">
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 opacity-10">
        <div className="h-[600px] w-[600px] rounded-full bg-primary-500 blur-3xl"></div>
      </div>
      <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/3 translate-y-1/4 opacity-10">
        <div className="h-[600px] w-[600px] rounded-full bg-secondary-500 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-600 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2"></span>
              #1 Rated Laundry Service in City
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Fresh Laundry, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                Delivered to Your Door
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
              Professional laundry service that fits your schedule. We pick up,
              clean, and deliver your clothes in 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/booking">
                <Button
                  size="lg"
                  rightIcon={<ArrowRight className="h-5 w-5" />}
                >
                  Schedule Pickup
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="secondary" size="lg">
                  View Services
                </Button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 text-sm text-gray-600 font-medium">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent-500 mr-2" />
                Free Pickup & Delivery
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent-500 mr-2" />
                Eco-Friendly Products
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-accent-500 mr-2" />
                Next Day Turnaround
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1545173168-9f1947eebb8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Fresh clean laundry in a basket"
                className="w-full h-auto object-cover"
              />

              <motion.div
                initial={{
                  y: 20,
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  delay: 0.8,
                  duration: 0.5,
                }}
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Order Complete</p>
                    <p className="text-xs text-gray-500">
                      Your clothes are ready for delivery!
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
