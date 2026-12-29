'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { personalInfo } from '@/data/content'

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      // Send email to your address
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })
      
      if (response.ok) {
        setSubmitStatus('success')
        setFormState({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus('idle'), 5000)
    }
  }

  return (
    <section id="contact" ref={containerRef} className="relative py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-50/30 to-transparent dark:via-accent-950/10 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="text-center mb-16">
          <span className="text-primary-500 dark:text-primary-400 font-medium mb-2 block">Get in touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="mt-4 text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">Have a project in mind? I&apos;d love to hear from you.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-8 mx-auto w-full max-w-xl lg:max-w-none">
            <div className="glass-card p-8 text-center lg:text-left">
              <h3 className="text-2xl font-bold font-display mb-6">Let&apos;s Connect</h3>
              <p className="text-dark-600 dark:text-dark-300 mb-8">I&apos;m always open to discussing new projects or opportunities.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center text-primary-500 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-dark-500 dark:text-dark-400">Email</p>
                    <a href={`mailto:${personalInfo.email}`} className="font-medium text-dark-700 dark:text-dark-200 hover:text-primary-500 break-all">{personalInfo.email}</a>
                  </div>
                </div>
                <div className="flex items-center gap-4 justify-center lg:justify-start">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center text-primary-500 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-dark-500 dark:text-dark-400">Location</p>
                    <p className="font-medium text-dark-700 dark:text-dark-200">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-8 border-t border-dark-200 dark:border-dark-700">
                <h4 className="font-semibold mb-4">Follow Me</h4>
                <div className="flex gap-4 justify-center lg:justify-start">
                  <SocialLink href={personalInfo.social.github} icon="github" />
                  <SocialLink href={personalInfo.social.linkedin} icon="linkedin" />
                  {personalInfo.social.twitter && <SocialLink href={personalInfo.social.twitter} icon="twitter" />}
                  <SocialLink href={personalInfo.social.whatsapp} icon="whatsapp" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }} className="mx-auto w-full max-w-xl lg:max-w-none">
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Name *</label>
                    <input name="name" value={formState.name} onChange={handleChange} placeholder="Your name" required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Email *</label>
                    <input type="email" name="email" value={formState.email} onChange={handleChange} placeholder="your@email.com" required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Subject *</label>
                  <input name="subject" value={formState.subject} onChange={handleChange} placeholder="What&apos;s this about?" required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">Message *</label>
                  <textarea name="message" value={formState.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5} required className="w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none" />
                </div>
                <motion.button type="submit" disabled={isSubmitting} className="w-full magnetic-btn disabled:opacity-50" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
                {submitStatus === 'success' && <p className="text-green-500 text-center">Message sent successfully!</p>}
                {submitStatus === 'error' && <p className="text-red-500 text-center">Something went wrong. Try again.</p>}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function SocialLink({ href, icon }: { href: string; icon: string }) {
  const icons: Record<string, JSX.Element> = {
    github: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>,
    linkedin: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>,
    twitter: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
    whatsapp: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.048 1.035-1.048 2.538 0 1.502.953 2.954 1.088 3.159.135.206 2.135 3.602 5.293 4.933.735.305 1.309.487 1.756.623.737.226 1.409.194 1.94.117.591-.085 1.82-.721 2.077-1.418.257-.697.257-1.295.179-1.418-.078-.123-.272-.198-.57-.347z"/></svg>,
  }
  return (
    <motion.a href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-500 hover:text-white transition-all" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      {icons[icon]}
    </motion.a>
  )
}
