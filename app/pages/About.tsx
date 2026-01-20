'use client'

import React, { cloneElement } from 'react'
import { motion } from 'framer-motion'
import { Users, Heart, Shield, Award } from 'lucide-react'
import { CTABanner } from '../sections/CTABanner'
export function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="relative py-20 bg-primary-50">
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
            className="text-4xl font-bold text-gray-900 mb-6"
          >
            About FreshLaundry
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
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We're on a mission to give you back your free time. Founded in 2010,
            we've cleaned over 1 million pounds of laundry and helped thousands
            of families reclaim their weekends.
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-20">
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
            >
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Our team working together"
                className="rounded-3xl shadow-xl w-full"
              />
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
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  It all started with a broken washing machine and a busy
                  schedule. Our founder, Jane Doe, realized that laundry was the
                  one chore that consistently ate up her weekends.
                </p>
                <p>
                  She envisioned a service that was as easy as ordering a pizza
                  but delivered the quality of a high-end dry cleaner.
                  FreshLaundry was born with a simple promise: reliable,
                  high-quality laundry service at the tap of a button.
                </p>
                <p>
                  Today, we're a team of 50+ dedicated professionals serving the
                  entire metro area. We use state-of-the-art eco-friendly
                  machines and employ sustainable practices to ensure we're kind
                  to your clothes and the planet.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: <Users />,
                title: 'Customer First',
                desc: 'We obsess over every detail of your experience.',
              },
              {
                icon: <Heart />,
                title: 'Care',
                desc: 'We treat your clothes as if they were our own.',
              },
              {
                icon: <Shield />,
                title: 'Integrity',
                desc: 'Honest pricing and transparent communication.',
              },
              {
                icon: <Award />,
                title: 'Excellence',
                desc: "We don't settle for 'good enough' cleaning.",
              },
            ].map((value, index) => (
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
                  delay: index * 0.1,
                }}
                className="bg-white p-8 rounded-2xl shadow-sm text-center"
              >
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  {cloneElement(value.icon as React.ReactElement, {
                    // className: 'h-6 w-6',
                  })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <CTABanner />
    </div>
  )
}
