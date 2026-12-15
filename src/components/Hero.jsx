import React from 'react'
import { FaArrowRight, FaDownload, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

const baseUrl = import.meta.env.BASE_URL

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/azaan-ul-haq/', icon: FaLinkedin },
  { label: 'GitHub', href: 'https://github.com/azaanulhaq439', icon: FaGithub },
  { label: 'Email', href: 'mailto:azaanulhaq439@gmail.com', icon: FaEnvelope }
]

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[760px] items-center overflow-hidden pt-28 pb-16 sm:min-h-screen lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
        <div className="absolute left-[-10rem] top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-6rem] h-96 w-96 rounded-full bg-cyan-400/5 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center rounded-full border border-accent/25 bg-accent/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Product delivery · Agile execution · Technical thinking
            </p>

            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Azaan Ul Haq
            </h1>

            <p className="mt-5 max-w-3xl text-xl font-semibold leading-snug text-accent sm:text-2xl">
              Product Owner | Agile Delivery | Technical Project Management
            </p>

            <p className="mt-3 text-sm font-medium text-slate-400">
              Current designation: Science & Engineering Associate at UBL
            </p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              I bridge business requirements and technology to deliver digital products, coordinate cross-functional teams, and transform complex operational challenges into scalable solutions.
            </p>

            <div className="mt-7 flex flex-wrap gap-2" aria-label="Professional focus areas">
              {['Product Management', 'Agile Delivery', 'Digital Transformation', 'Technical Solutions'].map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-md border border-slate-700 bg-secondary/60 px-3 py-1.5 text-xs font-medium text-slate-300"
                >
                  {keyword}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white shadow-lg shadow-accent/10 transition-all hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                View My Work <FaArrowRight size={14} />
              </button>
              <a
                href={`${baseUrl}Azaan_Ul_Haq_Resume.pdf`}
                download="Azaan-Ul-Haq-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 bg-secondary/40 px-6 py-3 text-base font-semibold text-white transition-all hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <FaDownload size={14} /> Download Resume
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label={label}
                  title={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="home-img mx-auto flex items-center justify-center mt-8 lg:mx-0 lg:ml-auto lg:mt-0">
            <img src={`${baseUrl}profilepic.jpeg`} alt="Azaan Ul Haq" loading="eager" />
          </div>
        </div>
      </div>
    </section>
  )
}
