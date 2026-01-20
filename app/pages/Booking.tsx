'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { CheckCircle, Calendar, Truck, MapPin } from 'lucide-react'
export function Booking() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setStep(3)
    }, 1500)
  }
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -z-10"></div>
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= s ? 'bg-primary-500 text-white' : 'bg-white text-gray-400 border border-gray-200'}`}
              >
                {step > s ? <CheckCircle className="h-6 w-6" /> : s}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm font-medium text-gray-600">
            <span>Details</span>
            <span>Schedule</span>
            <span>Confirm</span>
          </div>
        </div>

        <motion.div
          key={step}
          initial={{
            opacity: 0,
            x: 20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: -20,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          <Card className="shadow-lg">
            {step === 1 && (
              <form onSubmit={() => setStep(2)}>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Contact Details
                  </h2>
                  <p className="text-gray-600">
                    Where should we pick up your laundry?
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <Input label="First Name" placeholder="John" required />
                  <Input label="Last Name" placeholder="Doe" required />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    className="md:col-span-2"
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    required
                  />
                  <Input label="Zip Code" placeholder="12345" required />
                  <Input
                    label="Address"
                    placeholder="123 Main St, Apt 4B"
                    required
                    className="md:col-span-2"
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="submit" size="lg">
                    Next: Schedule Pickup
                  </Button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit}>
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Schedule Pickup
                  </h2>
                  <p className="text-gray-600">
                    Choose a convenient time for us to come by.
                  </p>
                </div>

                <div className="space-y-6 mb-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Select
                      label="Service Type"
                      options={[
                        {
                          value: 'wash-fold',
                          label: 'Wash & Fold',
                        },
                        {
                          value: 'dry-cleaning',
                          label: 'Dry Cleaning',
                        },
                        {
                          value: 'both',
                          label: 'Both',
                        },
                      ]}
                      required
                    />
                    <Select
                      label="Frequency"
                      options={[
                        {
                          value: 'one-time',
                          label: 'One-time Pickup',
                        },
                        {
                          value: 'weekly',
                          label: 'Weekly (Save 10%)',
                        },
                        {
                          value: 'biweekly',
                          label: 'Bi-weekly (Save 5%)',
                        },
                      ]}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Pickup Date" type="date" required />
                    <Select
                      label="Pickup Time Window"
                      options={[
                        {
                          value: 'morning',
                          label: 'Morning (8am - 12pm)',
                        },
                        {
                          value: 'afternoon',
                          label: 'Afternoon (12pm - 4pm)',
                        },
                        {
                          value: 'evening',
                          label: 'Evening (4pm - 8pm)',
                        },
                      ]}
                      required
                    />
                  </div>

                  <Input
                    label="Special Instructions (Optional)"
                    placeholder="Gate code, specific detergent requests, etc."
                  />
                </div>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button type="submit" size="lg" isLoading={isSubmitting}>
                    Confirm Booking
                  </Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Booking Confirmed!
                </h2>
                <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
                  We've sent a confirmation email to your inbox. Our driver will
                  arrive during your selected window.
                </p>

                <div className="bg-gray-50 p-6 rounded-xl max-w-sm mx-auto mb-8 text-left">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-700 font-medium">
                      Tomorrow, 8am - 12pm
                    </span>
                  </div>
                  <div className="flex items-center mb-4">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-700 font-medium">
                      123 Main St, Apt 4B
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="h-5 w-5 text-gray-400 mr-3" />
                    <span className="text-gray-700 font-medium">
                      Wash & Fold Service
                    </span>
                  </div>
                </div>

                <Button onClick={() => (window.location.href = '/')}>
                  Return Home
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
