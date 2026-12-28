'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skills, skillMarquee } from '@/data/content'

const skillCategories = [
  { key: 'frontend' as const, title: 'Frontend', icon: '🎨' },
  { key: 'backend' as const, title: 'Backend', icon: '⚙️' },
  { key: 'databases' as const, title: 'Databases', icon: '🗄️' },
  { key: 'tools' as const, title: 'Tools', icon: '🛠️' },
]

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent dark:via-primary-950/10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-medium mb-2 block">
            What I work with
          </span>
          <h2 className="section-title">Skills & Tools</h2>
          <p className="mt-4 text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bold font-display">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {skills[category.key].map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={catIndex * 0.1 + skillIndex * 0.05}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 overflow-hidden"
        >
          <div className="relative">
            {/* Gradient masks */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white dark:from-dark-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white dark:from-dark-950 to-transparent z-10" />

            {/* Marquee content */}
            <div className="flex animate-marquee">
              {[...skillMarquee, ...skillMarquee].map((skill, index) => (
                <div
                  key={`${skill}-${index}`}
                  className="flex-shrink-0 mx-4 px-6 py-3 glass-card text-sm font-medium text-dark-600 dark:text-dark-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SkillBar({
  name,
  level,
  delay,
  isInView,
}: {
  name: string
  level: number
  delay: number
  isInView: boolean
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
          {name}
        </span>
        <span className="text-sm text-dark-500 dark:text-dark-400">
          {level}%
        </span>
      </div>
      <div className="h-2 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
        />
      </div>
    </div>
  )
}
