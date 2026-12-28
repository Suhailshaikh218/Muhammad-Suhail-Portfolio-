'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { certificates, type Certificate, type CertCategory } from '@/data/content'
import { clsx } from 'clsx'

const CATEGORIES: CertCategory[] = ['All', 'Leadership', 'Technical/AI', 'Healthcare', 'Letters']

const categoryBadgeClass: Record<CertCategory, string> = {
  All:          'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300',
  Leadership:   'bg-green-500/10 text-green-700 dark:text-green-300 border border-green-500/20',
  'Technical/AI': 'bg-primary-500/10 text-primary-700 dark:text-primary-300 border border-primary-500/20',
  Healthcare:   'bg-accent-500/10 text-accent-700 dark:text-accent-300 border border-accent-500/20',
  Letters:      'bg-dark-500/10 text-dark-700 dark:text-dark-300 border border-dark-500/20',
}

export function CertificatesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [activeFilter, setActiveFilter] = useState<CertCategory>('All')
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const filtered = activeFilter === 'All'
    ? certificates
    : certificates.filter((c) => c.category === activeFilter)

  return (
    <section
      id="certificates"
      ref={containerRef}
      className="relative py-20 md:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent dark:via-primary-950/10 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-primary-500 dark:text-primary-400 font-medium mb-2 block tracking-wide uppercase text-sm">
            Credentials
          </span>
          <h2 className="section-title">Certificates &amp; Letters</h2>
          <p className="mt-4 text-dark-500 dark:text-dark-400 max-w-2xl mx-auto text-sm">
            Certifications, letters of experience, recommendations, and programme completions.
            Click any card to view details.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={clsx(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeFilter === cat
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-md'
                  : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700 hover:border-primary-500/50',
              )}
            >
              {cat}
              <span className="ml-1.5 text-xs opacity-60">
                ({cat === 'All' ? certificates.length : certificates.filter(c => c.category === cat).length})
              </span>
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
          >
            {filtered.map((cert, index) => (
              <CertCard
                key={cert.id}
                cert={cert}
                index={index}
                isInView={isInView}
                onClick={() => setSelectedCert(cert)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

// ── Card ──────────────────────────────────────────────────────────────────────

function CertCard({
  cert,
  index,
  isInView,
  onClick,
}: {
  cert: Certificate
  index: number
  isInView: boolean
  onClick: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="glass-card h-full overflow-hidden transition-shadow duration-300 group-hover:shadow-lg group-hover:shadow-primary-500/10">
        {/* Thumbnail */}
        <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary-500/10 via-dark-100/50 to-accent-500/10 dark:from-primary-500/15 dark:via-dark-800 dark:to-accent-500/15">
          {cert.image ? (
            <Image
              src={cert.image}
              alt={cert.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
              <DocumentIcon category={cert.category} />
              <span className="text-xs text-dark-400 dark:text-dark-500 text-center leading-snug">
                No file uploaded
              </span>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-dark-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <span className="text-white text-sm font-medium flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Details
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Category badge */}
          <span className={clsx('inline-block px-2.5 py-0.5 text-xs font-medium rounded-full mb-3', categoryBadgeClass[cert.category])}>
            {cert.category}
          </span>

          <h3 className="text-sm font-bold font-display leading-snug text-dark-900 dark:text-dark-50 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors mb-2">
            {cert.title}
          </h3>

          <p className="text-xs text-dark-500 dark:text-dark-400 mb-1">{cert.issuer}</p>
          <p className="text-xs text-dark-400 dark:text-dark-500">{cert.date}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────

function CertModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-dark-950/85 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.93, opacity: 0, y: 20 }}
          animate={{ scale: 1,    opacity: 1, y: 0  }}
          exit={{    scale: 0.93, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          className="relative max-w-2xl w-full glass-card p-6 md:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-dark-100 dark:bg-dark-800 flex items-center justify-center hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors z-10"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Preview area */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-primary-500/15 via-dark-100/40 to-accent-500/15 dark:via-dark-800 flex items-center justify-center relative group">
              {cert.image ? (
                <>
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain cursor-pointer"
                    onClick={() => setIsFullscreen(true)}
                  />
                  {/* Fullscreen button overlay */}
                  <button
                    onClick={() => setIsFullscreen(true)}
                    className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"
                  >
                    <div className="flex flex-col items-center gap-2 text-white">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      <span className="text-sm font-medium">View Full Size</span>
                    </div>
                  </button>
                </>
              ) : (
                <div className="text-center p-6">
                  <DocumentIcon category={cert.category} large />
                  <p className="mt-3 text-xs text-dark-500 dark:text-dark-400 leading-relaxed">
                    No file uploaded yet.
                  </p>
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center space-y-4">
              <span className={clsx('inline-block w-fit px-3 py-1 text-xs font-medium rounded-full', categoryBadgeClass[cert.category])}>
                {cert.category}
              </span>

              <h3 className="text-xl font-bold font-display leading-snug text-dark-900 dark:text-dark-50">
                {cert.title}
              </h3>

              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wide text-dark-400 dark:text-dark-500 mb-0.5">Issuer</dt>
                  <dd className="font-medium text-dark-700 dark:text-dark-200">{cert.issuer}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wide text-dark-400 dark:text-dark-500 mb-0.5">Date</dt>
                  <dd className="font-medium text-dark-700 dark:text-dark-200">{cert.date}</dd>
                </div>
              </dl>

              <p className="text-sm text-dark-600 dark:text-dark-300 leading-relaxed">
                {cert.description}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Fullscreen Image Viewer */}
      <AnimatePresence>
        {isFullscreen && cert.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-dark-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsFullscreen(false)}
          >
            {/* Close button */}
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              aria-label="Close fullscreen"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Certificate title */}
            <div className="absolute top-4 left-4 right-20 glass-card px-4 py-2">
              <h3 className="text-white font-medium text-sm truncate">{cert.title}</h3>
            </div>

            {/* Full size image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full h-full max-w-7xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                className="object-contain"
                quality={100}
              />
            </motion.div>

            {/* Instruction */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
              Click anywhere to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Document icon ─────────────────────────────────────────────────────────────

function DocumentIcon({ category, large }: { category: CertCategory; large?: boolean }) {
  const size = large ? 'w-12 h-12' : 'w-8 h-8'
  const colorClass: Record<CertCategory, string> = {
    All:            'text-dark-400',
    Leadership:     'text-green-500',
    'Technical/AI': 'text-primary-500',
    Healthcare:     'text-accent-500',
    Letters:        'text-dark-500',
  }
  return (
    <svg className={clsx(size, colorClass[category], 'opacity-60')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )
}
