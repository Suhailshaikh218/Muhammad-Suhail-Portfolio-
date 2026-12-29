'use client'

import { motion } from 'framer-motion'
import { personalInfo, navLinks } from '@/data/content'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-16 overflow-hidden border-t border-dark-200 dark:border-dark-800">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-100/50 to-transparent dark:from-dark-900/50 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Logo and tagline */}
          <div className="text-center md:text-left">
            <motion.a
              href="#hero"
              className="inline-block text-xl font-bold font-display gradient-text mb-4"
              whileHover={{ scale: 1.05 }}
            >
              Muhammad Suhail Shaikh
            </motion.a>
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              {personalInfo.tagline}
            </p>
          </div>

          {/* Animated large name */}
          <div className="hidden md:flex justify-center">
            <motion.h2
              initial={{ opacity: 0.3 }}
              whileHover={{ opacity: 1 }}
              className="text-3xl lg:text-4xl font-bold font-display gradient-text select-none"
            >
              Muhammad Suhail
            </motion.h2>
          </div>

          {/* Navigation and social */}
          <div className="text-center md:text-right">
            <nav className="flex flex-wrap justify-center md:justify-end gap-4 mb-4">
              {navLinks.slice(0, 4).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex justify-center md:justify-end gap-4">
              <SocialIcon href={personalInfo.social.github} icon="github" />
              <SocialIcon href={personalInfo.social.linkedin} icon="linkedin" />
              {personalInfo.social.twitter && <SocialIcon href={personalInfo.social.twitter} icon="twitter" />}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-gradient-to-r from-transparent via-dark-300 dark:via-dark-700 to-transparent" />

        {/* Copyright and back to top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-sm text-dark-500 dark:text-dark-400">
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <motion.a
            href="#hero"
            className="flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            whileHover={{ y: -2 }}
          >
            Back to top
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.a>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ href, icon }: { href: string; icon: string }) {
  const icons: Record<string, JSX.Element> = {
    github: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full flex items-center justify-center text-dark-500 dark:text-dark-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {icons[icon]}
    </motion.a>
  )
}
