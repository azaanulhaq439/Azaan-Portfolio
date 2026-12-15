import React, { useState } from 'react'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const encodeForm = (data) => Object.keys(data).map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`).join('&')

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm({ 'form-name': 'contact', 'bot-field': '', ...formData })
      })
      if (!response.ok) throw new Error('Form submission failed')
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      window.setTimeout(() => setSubmitted(false), 4000)
    } catch (error) {
      console.error('Netlify form submit failed:', error)
    }
  }

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Contact</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Let's Connect and Build Something Meaningful</h2>
          <p className="mt-4 leading-7 text-slate-400">I'm always interested in connecting with professionals, exploring opportunities in Product Management and Project Delivery, and collaborating on technology-driven initiatives.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-xl border border-slate-700/80 bg-primary/35 p-6">
            <div className="space-y-5">
              <a href="mailto:azaanulhaq439@gmail.com" className="flex items-start gap-4 rounded-lg text-slate-300 transition-colors hover:text-accent">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent"><FaEnvelope size={15} /></span>
                <span><span className="block text-sm font-semibold text-white">Email</span><span className="mt-1 block text-sm break-all">azaanulhaq439@gmail.com</span></span>
              </a>
              <a href="tel:+923209359822" className="flex items-start gap-4 rounded-lg text-slate-300 transition-colors hover:text-accent">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent"><FaPhone size={15} /></span>
                <span><span className="block text-sm font-semibold text-white">Phone</span><span className="mt-1 block text-sm">+92 320 9359822</span></span>
              </a>
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent"><FaMapMarkerAlt size={15} /></span>
                <span><span className="block text-sm font-semibold text-white">Location</span><span className="mt-1 block text-sm text-slate-300">Islamabad, Pakistan</span></span>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-700 pt-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Professional links</p>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.linkedin.com/in/azaan-ul-haq/" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 px-3 text-sm text-slate-300 hover:border-accent/50 hover:text-accent"><FaLinkedin /> LinkedIn</a>
                <a href="https://github.com/azaanulhaq439" target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 px-3 text-sm text-slate-300 hover:border-accent/50 hover:text-accent"><FaGithub /> GitHub</a>
                <a href="/Azaan_Ul_Haq_Resume.pdf" download className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 px-3 text-sm text-slate-300 hover:border-accent/50 hover:text-accent"><FaDownload /> Resume</a>
              </div>
            </div>
          </div>

          <form name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit} className="grid gap-4 rounded-xl border border-slate-700/80 bg-secondary/50 p-6">
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-white">Name<input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-field mt-2" placeholder="Your full name" /></label>
              <label className="text-sm font-medium text-white">Email<input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field mt-2" placeholder="you@example.com" /></label>
            </div>
            <label className="text-sm font-medium text-white">Subject<input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="input-field mt-2" placeholder="Opportunity or collaboration" /></label>
            <label className="text-sm font-medium text-white">Message<textarea name="message" value={formData.message} onChange={handleChange} required rows="5" className="input-field mt-2 resize-none" placeholder="Share a little about your message" /></label>
            {submitted && <p className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">Message received. Thank you for reaching out.</p>}
            <button type="submit" className="btn-primary w-full py-3 text-base font-semibold">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
