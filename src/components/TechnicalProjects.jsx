import React from 'react'
import { FaCode, FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'Timesheet Automation System',
    description: 'A desktop utility for timesheet processing, cost calculations, and report generation.',
    technologies: ['Python', 'Tkinter', 'Pandas', 'CSV'],
    features: ['CSV processing', 'Automated calculations', 'Cost reports']
  },
  {
    title: 'QR Document Verification System',
    description: 'A document verification platform using QR codes to check authenticity and record verification activity.',
    technologies: ['QR Code', 'Web Development', 'Backend Integration'],
    features: ['QR code generation', 'Document verification', 'Verification status', 'Audit trail']
  },
  {
    title: 'Arabic Localization Initiative',
    description: 'An interface localization initiative supporting Arabic language experiences and right-to-left layouts.',
    technologies: ['React', 'UI/UX', 'RTL'],
    features: ['Right-to-left layout', 'Language switching', 'UI adaptation']
  },
  {
    title: 'Branvia E-commerce',
    description: 'A full-stack e-commerce application for product discovery, authentication, cart, and order management.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    features: ['Authentication', 'Product catalog', 'Cart and checkout', 'Order management']
  }
]

export default function TechnicalProjects() {
  return (
    <section id="technical-projects" className="section-padding border-t border-slate-800/60 bg-secondary/20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Engineering</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Technical Projects</h2>
          </div>
          <a href="https://github.com/azaanulhaq439" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label="Visit Azaan Ul Haq's GitHub profile">
            <FaGithub /> GitHub profile
          </a>
        </div>

        <div className="grid gap-x-8 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="border-t border-slate-700 py-6">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-accent/20 bg-accent/10 text-accent" aria-hidden="true"><FaCode size={15} /></span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{project.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {project.features.map((feature) => <li key={feature} className="text-xs text-slate-300 before:mr-2 before:text-accent before:content-['•']">{feature}</li>)}
                  </ul>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                    {project.technologies.map((technology) => <li key={technology} className="rounded border border-slate-700 px-2.5 py-1 text-[11px] text-slate-400">{technology}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}