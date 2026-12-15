import React, { useState } from 'react'
import { FaArrowRight, FaGithub, FaCode } from 'react-icons/fa'

const caseStudies = [
  {
    title: 'UBL Rozgar Referral Program',
    category: 'Product Delivery / Digital Banking',
    overview: 'A digital referral-based banking program enabling existing users to refer potential customers and reward participation when qualifying accounts are opened.',
    role: 'Requirements, coordination, UAT, and release-readiness support.',
    problem: 'Translate a customer referral journey into clear, technically feasible product requirements.',
    approach: 'Refined requirements and user stories, mapped dependencies, and coordinated delivery across product, development, QA, and operations.',
    outcome: 'Created a structured delivery view across requirements, testing, UI migration, and stakeholder readiness.',
    skills: ['Requirements', 'User Stories', 'UAT', 'API Dependencies', 'Release Coordination']
  },
  {
    title: 'Jira-Based Project Delivery Management',
    category: 'Agile / Project Management',
    overview: 'A Jira-based tracking setup for improving theme-wise visibility, delivery monitoring, dependencies, and stakeholder reporting.',
    role: 'Workflow organization, delivery tracking, status reporting, and team guidance.',
    problem: 'Improve visibility across multiple workstreams and delivery dependencies.',
    approach: 'Organized themes and epics, configured workflow views, and defined delivery status, dates, risks, and reporting needs.',
    outcome: 'Established a consistent framework for monitoring progress and communicating delivery status.',
    skills: ['Jira', 'Scrum', 'Kanban', 'Risk Tracking', 'Stakeholder Reporting']
  },
  {
    title: 'Facial Liveness & Biometric Verification',
    category: 'Digital Banking / Technical Product Delivery',
    overview: 'A digital identity initiative evaluating facial liveness and biometric verification capabilities for customer verification.',
    role: 'Vendor coordination, proposal analysis, requirements clarification, and testing coordination.',
    problem: 'Compare technical proposals while aligning security, integration, and delivery requirements.',
    approach: 'Evaluated SDK capabilities, tracked integration dependencies, clarified requirements, and coordinated test and sign-off activities.',
    outcome: 'Supported informed technical evaluation and stakeholder alignment through documented requirements and readiness tracking.',
    skills: ['Vendor Coordination', 'SDK Evaluation', 'Integration Analysis', 'UAT', 'Risk Management']
  },
  {
    title: 'Data Analytics & Reporting',
    category: 'Business Intelligence / Analytics',
    overview: 'A reporting initiative using Tableau and Data Mart data to improve visibility into digital banking performance and product insights.',
    role: 'Reporting requirements, dashboard coordination, and business–technical collaboration.',
    problem: 'Convert reporting needs into a clear, usable structure for stakeholder visibility.',
    approach: 'Clarified metrics and reporting structures, aligned data availability, and coordinated dashboard requirements and validation.',
    outcome: 'Established a clearer reporting process for monitoring product and operational information.',
    skills: ['Tableau', 'SQL', 'Requirements', 'Data Visualization', 'Impact Analysis']
  }
]

const technicalProjects = [
  { title: 'Timesheet Automation System', description: 'A desktop automation solution for timesheet processing, cost calculations, and report generation.', tech: ['Python', 'Tkinter', 'Pandas', 'CSV'], features: ['CSV processing', 'Automated calculations', 'Cost reporting', 'Data handling'] },
  { title: 'QR Document Verification System', description: 'A document verification platform that uses QR codes to verify authenticity and track verification activity.', tech: ['QR Code', 'Web Development', 'Backend Integration'], features: ['QR code generation', 'Document verification', 'Verification status', 'Logging and audit trail'] },
  { title: 'Arabic Localization Initiative', description: 'An interface localization initiative supporting Arabic language experiences and right-to-left layouts.', tech: ['React', 'UI/UX', 'RTL'], features: ['Right-to-left layout', 'Language switching', 'UI adaptation', 'Regional usability'] },
  { title: 'Branvia E-commerce', description: 'A full-stack e-commerce application for product discovery, authentication, cart, and order management.', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'], features: ['Authentication', 'Product catalog', 'Filtering and cart', 'Checkout and orders'] }
]

function CaseStudyCard({ study }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-700/80 bg-secondary/50 p-6 transition-colors hover:border-slate-600">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-accent">{study.category}</p>
      <h3 className="text-xl font-bold text-white">{study.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{study.overview}</p>
      <p className="mt-4 text-sm text-slate-400"><span className="font-semibold text-slate-200">My role:</span> {study.role}</p>

      {expanded && (
        <div className="mt-5 space-y-4 border-t border-slate-700 pt-5 text-sm">
          <div><p className="font-semibold text-white">Problem</p><p className="mt-1 leading-6 text-slate-400">{study.problem}</p></div>
          <div><p className="font-semibold text-white">Approach</p><p className="mt-1 leading-6 text-slate-400">{study.approach}</p></div>
          <div><p className="font-semibold text-white">Outcome</p><p className="mt-1 leading-6 text-slate-400">{study.outcome}</p></div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {study.skills.map((skill) => <span key={skill} className="rounded-md border border-slate-700 bg-primary/50 px-2.5 py-1 text-xs text-slate-300">{skill}</span>)}
      </div>

      <button type="button" onClick={() => setExpanded((value) => !value)} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-accent hover:text-white" aria-expanded={expanded}>
        {expanded ? 'Hide Case Study' : 'View Case Study'} <FaArrowRight size={12} />
      </button>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Portfolio</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Featured Product & Project Case Studies</h2>
          <p className="mt-4 max-w-3xl text-slate-400">Anonymized examples of product delivery, Agile coordination, technical evaluation, and reporting work.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {caseStudies.map((study) => <CaseStudyCard key={study.title} study={study} />)}
        </div>

        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Engineering</p>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">Technical Projects</h3>
            </div>
            <a href="https://github.com/azaanulhaq439" target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 text-sm font-semibold text-accent hover:text-white sm:inline-flex"><FaGithub /> GitHub</a>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {technicalProjects.map((project) => (
              <article key={project.title} className="card flex h-full flex-col">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent"><FaCode size={16} /></div>
                <h4 className="text-lg font-bold text-white">{project.title}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">{project.features.map((feature) => <li key={feature} className="before:mr-2 before:text-accent before:content-['•']">{feature}</li>)}</ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-700 pt-5">{project.tech.map((tech) => <span key={tech} className="rounded-full border border-slate-700 px-2.5 py-1 text-xs text-slate-300">{tech}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
