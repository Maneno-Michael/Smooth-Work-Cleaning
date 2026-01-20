'use client'

import React from 'react'
// import { Link } from 'react-router-dom'
import Link from 'next/link'
import { Button } from '../components/ui/Button'
export function CTABanner() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-10 md:p-16 text-center text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/2 translate-y-1/2"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Ditch Laundry Day?
            </h2>
            <p className="text-lg md:text-xl text-primary-50 mb-10 max-w-2xl mx-auto">
              Schedule your first pickup today and get $10 off your first order.
              Experience the freedom of a laundry-free life.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/booking">
                <Button
                  size="lg"
                  className="bg-white text-primary-600 hover:bg-gray-50 border-none w-full sm:w-auto"
                >
                  Schedule Pickup
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
