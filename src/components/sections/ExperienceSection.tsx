'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { experiences } from '@/data/content'
import { clsx } from 'clsx'

// Visual indicator label for each category
const typeLabel: Record<string, string> = {
  work:      'Work',
  education: 'Education',
  volunteer: 'Leadership',
}

const typeBadgeClass: Record<string, string> = {
  work:      'bg-primary-500/10 text-primary-700 dark:text-primary-300 border-primary-500/20',
  education: 'bg-accent-500/10  text-accent-700  dark:text-accent-300  border-accent-500/20',
  volunteer: 'bg-green-500/10   text-green-700   dark:text-green-300   border-green-500/20',
}

const typeDotClass: Record<string, string> = {
  work:      'bg-primary-500',
  education: 'bg-accent-500',
  volunteer: 'bg-green-500',
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const currentRoles = experiences.filter((e) => e.current)
  const pastEntries  = experiences.filter((e) => !e.current)

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-dark-950/80 dark:via-dark-900/50 dark:to-dark-950/80 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary-500 dark:text-primary-400 font-medium mb-2 block tracking-wide uppercase text-sm">
            Career & Education
          </span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </motion.div>

        {/* Active roles — featured cards */}
        {currentRoles.length > 0 && (
          <div className="mb-14 space-y-6">
            {currentRoles.map((role, i) => (
              <CurrentRoleCard key={role.id} role={role} delay={0.1 + i * 0.1} isInView={isInView} />
            ))}
          </div>
        )}

        {/* Past entries timeline */}
        <div className="relative">
          {/* Vertical rule — hidden on mobile, centred on md+ */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500/60 via-accent-500/40 to-primary-500/60 -translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {pastEntries.map((entry, index) => (
              <TimelineItem
                key={entry.id}
                experience={entry}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Current role card ──────────────────────────────────────────────────────────

function CurrentRoleCard({
  role,
  delay,
  isInView,
}: {
  role: typeof experiences[0]
  delay: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <div className="glass-card p-8 relative overflow-hidden bg-white/80 dark:bg-dark-900/60 border-primary-500/20 shadow-lg">
        {/* Ambient glows */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          {/* Status row */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-green-600 dark:text-green-500">
                Currently Active
              </span>
            </div>
            <span className={clsx('px-2.5 py-0.5 text-xs font-medium rounded-full border', typeBadgeClass[role.type])}>
              {typeLabel[role.type]}
            </span>
            {role.employmentType && (
              <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-dark-300">
                {role.employmentType}
              </span>
            )}
            {role.workMode && (
              <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-dark-300">
                {role.workMode}
              </span>
            )}
          </div>

          <h3 className="text-xl md:text-2xl font-bold font-display mb-1 text-gray-900 dark:text-dark-50">
            {role.role}
          </h3>
          <p className="text-base text-primary-600 dark:text-primary-400 font-medium mb-4">
            {role.company}
          </p>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-dark-400 mb-5">
            <span>{role.location}</span>
            <span className="hidden sm:inline text-gray-400 dark:text-dark-600">·</span>
            <span>{role.startDate} – {role.endDate}</span>
          </div>

          <p className="text-sm text-gray-700 dark:text-dark-300 mb-5 leading-relaxed">
            {role.description}
          </p>

          {role.highlights.length > 0 && (
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {role.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-dark-600 dark:text-dark-300">
                  <svg className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {h}
                </li>
              ))}
            </ul>
          )}

          {/* Related documents note */}
          {role.relatedDocuments && role.relatedDocuments.length > 0 && (
            <p className="mt-5 text-xs text-dark-400 dark:text-dark-500">
              Related documents available in the Credentials section.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ── Timeline item ──────────────────────────────────────────────────────────────

function TimelineItem({
  experience,
  index,
  isInView,
}: {
  experience: typeof experiences[0]
  index: number
  isInView: boolean
}) {
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.15 + index * 0.12 }}
      className="relative grid md:grid-cols-2 gap-4 md:gap-8"
    >
      {/* Timeline node */}
      <div className="hidden md:flex absolute left-1/2 top-5 -translate-x-1/2 z-10 items-center justify-center">
        <div className={clsx('w-3.5 h-3.5 rounded-full ring-2 ring-offset-2 ring-offset-white dark:ring-offset-dark-950', typeDotClass[experience.type])} />
      </div>

      {/* Mobile accent line */}
      <div className="md:hidden absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500/50 to-transparent" />

      {/* Content — left column on even, right on odd */}
      <div className={clsx(
        'pl-5 md:pl-0',
        isLeft ? 'md:col-start-1 md:pr-10' : 'md:col-start-2 md:pl-10',
      )}>
        <div className="glass-card p-5 md:p-6 bg-white/70 dark:bg-dark-900/50 border-gray-300/50 dark:border-dark-700/50 shadow">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className={clsx('px-2.5 py-0.5 text-xs font-medium rounded-full border', typeBadgeClass[experience.type])}>
              {typeLabel[experience.type]}
            </span>
            {experience.employmentType && (
              <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-dark-300">
                {experience.employmentType}
              </span>
            )}
            {experience.workMode && (
              <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 dark:bg-dark-800 text-gray-700 dark:text-dark-300">
                {experience.workMode}
              </span>
            )}
          </div>

          <h4 className="text-base font-bold font-display text-gray-900 dark:text-dark-50 leading-snug mb-1">
            {experience.role}
          </h4>
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mb-2">
            {experience.company}
          </p>

          <p className="text-xs text-gray-600 dark:text-dark-400 mb-3">
            {experience.location} &middot; {experience.startDate} – {experience.endDate}
          </p>

          <p className="text-sm text-gray-700 dark:text-dark-300 leading-relaxed">
            {experience.description}
          </p>

          {experience.highlights.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-sm text-gray-700 dark:text-dark-300">
              {experience.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-primary-600 dark:text-primary-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          {experience.relatedDocuments && experience.relatedDocuments.length > 0 && (
            <p className="mt-3 text-xs text-gray-500 dark:text-dark-500">
              Related documents available in the Credentials section.
            </p>
          )}
        </div>
      </div>

      {/* Empty column counterpart */}
      <div className={clsx('hidden md:block', isLeft ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1')} />
    </motion.div>
  )
}
