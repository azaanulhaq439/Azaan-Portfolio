import React, { useEffect, useState } from 'react'
import { FaBars, FaTimes, FaDownload, FaEnvelope, FaPhone } from 'react-icons/fa'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Technical', id: 'technical-projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' }
]

const baseUrl = import.meta.env.BASE_URL

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.location.href = `${import.meta.env.BASE_URL}#${id}`
    }
    setIsOpen(false)
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-800/90 bg-primary/95 shadow-lg shadow-slate-950/10 backdrop-blur-xl'
          : 'border-transparent bg-primary/70 backdrop-blur-md'
      }`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between lg:h-18">
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Go to home section"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-sm font-bold tracking-tight text-accent transition-colors group-hover:bg-accent group-hover:text-white">
              AU
            </span>
            <span className="hidden text-sm font-semibold text-white sm:block">Azaan Ul Haq</span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center lg:flex">
            <a
              href={`${baseUrl}Azaan_Ul_Haq_Resume.pdf`}
              download="Azaan-Ul-Haq-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition-all hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FaDownload size={13} />
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-secondary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`overflow-hidden border-t border-slate-800 transition-all duration-300 lg:hidden ${
            isOpen ? 'max-h-[560px] pb-4 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid gap-1 pt-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-secondary hover:text-white"
              >
                {item.label}
              </button>
            ))}
            <a
              href={`${baseUrl}Azaan_Ul_Haq_Resume.pdf`}
              download="Azaan-Ul-Haq-Resume.pdf"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white"
            >
              <FaDownload size={13} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
