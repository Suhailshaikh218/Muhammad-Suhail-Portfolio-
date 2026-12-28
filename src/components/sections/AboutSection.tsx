'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo, stats } from '@/data/content'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'

export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/50 to-transparent dark:via-primary-950/20 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-medium mb-2 block tracking-wide uppercase text-sm">
            Background
          </span>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="glass-card p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold font-display mb-6 text-dark-900 dark:text-dark-50">
                Developer · Healthcare Professional · Community Leader
              </h3>

              <div className="space-y-4 text-dark-600 dark:text-dark-300 leading-relaxed text-[0.95rem]">
                {personalInfo.bio.long.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph.trim()}</p>
                ))}
              </div>

              {/* Key areas */}
              <div className="mt-8 pt-8 border-t border-dark-200 dark:border-dark-700">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-dark-500 dark:text-dark-400 mb-4">
                  Key Areas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.keyAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-500/10 dark:bg-primary-500/20 text-primary-700 dark:text-primary-300 border border-primary-500/20"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick facts */}
              <div className="mt-8 pt-6 border-t border-dark-200 dark:border-dark-700">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-dark-500 dark:text-dark-400 mb-4">
                  Quick Facts
                </h4>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-3">
                  <QuickFact label="Location"   value={personalInfo.location} />
                  <QuickFact label="Email"       value={personalInfo.email} />
                  <QuickFact label="Focus"       value="Full-Stack & Agentic AI" />
                  <QuickFact label="Domain"      value={personalInfo.domain} />
                </dl>
              </div>
            </div>
          </motion.div>

          {/* Stats + highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Animated stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="glass-card p-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-dark-500 dark:text-dark-400 mt-2 font-medium uppercase tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Current role card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-green-500">
                  Currently Active
                </span>
              </div>
              <h4 className="font-semibold text-dark-800 dark:text-dark-100 mb-1">
                Reporting Officer — YLP 2.0
              </h4>
              <p className="text-sm text-dark-600 dark:text-dark-300">
                Combine Foundation · Contract, Hybrid · Badin, Sindh, Pakistan · Aug 5, 2026 – Present
              </p>
            </motion.div>

            {/* Education highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-widest text-primary-500 dark:text-primary-400">
                  In Progress
                </span>
              </div>
              <h4 className="font-semibold text-dark-800 dark:text-dark-100 mb-1">
                BSN Generic (Nursing) — 4th Semester
              </h4>
              <p className="text-sm text-dark-600 dark:text-dark-300">
                BINAHS, affiliated with LUMHS · Badin, Sindh · Apr 2025 – Present
              </p>
            </motion.div>

            {/* Healthcare background */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="glass-card p-6"
            >
              <h4 className="font-semibold text-dark-800 dark:text-dark-100 mb-2">
                Healthcare Background
              </h4>
              <p className="text-sm text-dark-600 dark:text-dark-300">
                OT Technician background, clinical nursing training, and 11 months of healthcare supply
                and logistics operations at The Indus Hospital, Badin.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function QuickFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-dark-500 dark:text-dark-400 uppercase tracking-wide">{label}</dt>
      <dd className="text-sm font-medium text-dark-700 dark:text-dark-200 mt-0.5">{value}</dd>
    </div>
  )
}
