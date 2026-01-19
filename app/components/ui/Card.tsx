import React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  noPadding?: boolean
}
export function Card({
  children,
  className = '',
  hover = false,
  noPadding = false,
  ...props
}: CardProps) {
  const baseStyles =
    'bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden'
  const paddingStyles = noPadding ? '' : 'p-6'
  const motionProps = hover
    ? {
        whileHover: {
          y: -4,
          boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
        },
        transition: {
          duration: 0.2,
        },
      }
    : {}
  return (
    <motion.div
      className={`${baseStyles} ${paddingStyles} ${className}`}
      {...motionProps}
      {...(props as HTMLMotionProps<'div'>)}
    >
      {children}
    </motion.div>
  )
}
