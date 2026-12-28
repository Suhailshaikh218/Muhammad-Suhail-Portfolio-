'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { clsx } from 'clsx'

interface MagneticButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'secondary'
  className?: string
  download?: boolean
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  download = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { damping: 15, stiffness: 150 }
  const xSpring = useSpring(x, springConfig)
  const ySpring = useSpring(y, springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    x.set(e.clientX - centerX)
    y.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  const baseStyles = clsx(
    'relative inline-flex items-center justify-center px-8 py-4 overflow-hidden rounded-full font-medium transition-all duration-300',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
    className
  )

  const variants = {
    primary: clsx(
      'bg-gradient-to-r from-primary-500 to-accent-500 text-white',
      'hover:shadow-lg hover:shadow-primary-500/25',
      'dark:shadow-none'
    ),
    outline: clsx(
      'border-2 border-primary-500 text-primary-500 bg-transparent',
      'hover:bg-primary-500 hover:text-white',
      'dark:border-primary-400 dark:text-primary-400',
      'dark:hover:bg-primary-400 dark:hover:text-dark-900'
    ),
    secondary: clsx(
      'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
      'hover:shadow-lg hover:shadow-green-500/25',
      'dark:shadow-none'
    ),
  }

  const content = (
    <>
      {/* Animated background */}
      {(variant === 'primary' || variant === 'secondary') && (
        <motion.span
          className={clsx(
            "absolute inset-0",
            variant === 'primary' && "bg-gradient-to-r from-accent-500 to-primary-500",
            variant === 'secondary' && "bg-gradient-to-r from-emerald-500 to-green-500"
          )}
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '0%' : '-100%' }}
          transition={{ duration: 0.3 }}
        />
      )}
      
      {/* Text content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

      {/* Hover glow */}
      <motion.span
        className="absolute inset-0 rounded-full opacity-0"
        animate={{ opacity: isHovered ? 0.5 : 0 }}
        style={{
          background: 'radial-gradient(circle at center, rgba(14,165,233,0.3) 0%, transparent 70%)',
        }}
      />
    </>
  )

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={clsx(baseStyles, variants[variant])}
        style={{ x: xSpring, y: ySpring }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.95 }}
        {...(download && { download: true, target: '_blank', rel: 'noopener noreferrer' })}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      className={clsx(baseStyles, variants[variant])}
      style={{ x: xSpring, y: ySpring }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
    >
      {content}
    </motion.button>
  )
}
