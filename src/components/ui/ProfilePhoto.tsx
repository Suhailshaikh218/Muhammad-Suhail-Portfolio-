'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export function ProfilePhoto() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), {
    stiffness: 300,
    damping: 30,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    x.set(e.clientX - centerX)
    y.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative perspective-1000"
    >
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 blur-2xl opacity-30 animate-pulse-slow" />
      
      {/* Animated ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute -inset-2 rounded-full"
      >
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/30" />
      </motion.div>
      
      {/* Another rotating ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        className="absolute -inset-4 rounded-full"
      >
        <div className="absolute inset-0 rounded-full border border-accent-500/20" />
      </motion.div>

      {/* Main photo container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full preserve-3d cursor-pointer"
      >
        {/* Gradient border */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 via-accent-500 to-primary-500 p-[3px]">
          <div className="absolute inset-[3px] rounded-full bg-white dark:bg-dark-950" />
        </div>
        
        {/* Image */}
        <div className="absolute inset-2 rounded-full overflow-hidden">
          <Image 
            src="/images/profile/alternate-blue-suit.jpg" 
            alt="Muhammad Suhail Shaikh" 
            fill 
            className="object-cover"
            priority
          />
        </div>

        {/* Reflection effect */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none" />
      </motion.div>

      {/* Floating badges */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl glass-card flex items-center justify-center shadow-lg"
        style={{ transform: 'translateZ(50px)' }}
      >
        <span className="text-xl sm:text-2xl">🚀</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl glass-card flex items-center justify-center shadow-lg"
        style={{ transform: 'translateZ(50px)' }}
      >
        <span className="text-xl sm:text-2xl">💻</span>
      </motion.div>
    </div>
  )
}
