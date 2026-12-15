import React from 'react'
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa'

const experiences = [
  {
    title: 'Science & Engineering Associate',
    company: 'United Bank Limited (UBL)',
    department: 'Information Technology Group — Innovation & Creative Technology',
    period: '2025 – Present',
    location: 'Islamabad, Pakistan',
    highlights: [
      'Support digital product delivery through Agile methodologies, Jira, and Confluence.',
      'Translate business requirements into user stories, functional requirements, and delivery tasks.',
      'Coordinate with Product Owners, developers, QA teams, and vendors to track progress and dependencies.',
      'Support backlog management, sprint visibility, release planning, and go-live coordination.',
      'Coordinate UAT activities, facilitate walkthroughs, and track testing feedback to closure.',
      'Prepare status reports, dashboards, and stakeholder updates to improve delivery transparency.'
    ]
  },
  {
    title: 'IT Officer',
    company: 'Ezdaan Associates SMC Pvt. Ltd.',
    department: 'Information Technology',
    period: '2024 – 2025',
    location: 'Islamabad, Pakistan',
    highlights: [
      'Supported IT infrastructure and system administration.',
      'Performed network troubleshooting and technical support.',
      'Assisted with system deployment, monitoring, and maintenance.',
      'Supported backup, disaster recovery, and business continuity activities.',
      'Coordinated hardware maintenance and vendor-related technical activities.',
      'Prepared technical documentation and supported end users.'
    ]
  },
  {
    title: 'MERN Stack Developer',
    company: 'Actim Solutions Pvt. Ltd.',
    department: 'Software Development',
    period: '2023 – 2024',
    location: 'Pakistan',
    highlights: [
      'Developed full-stack applications using React, Node.js, Express, and MongoDB.',
      'Built and integrated REST APIs.',
      'Implemented authentication and authorization functionality.',
      'Developed responsive user interfaces and database-driven features.',
      'Used Git and Agile development practices.'
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Career Experience</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Professional Experience</h2>
        </div>

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[23px] before:top-8 before:hidden before:w-px before:bg-slate-700 md:before:block">
          {experiences.map((job) => (
            <article key={`${job.company}-${job.title}`} className="relative grid gap-5 rounded-xl border border-slate-700/80 bg-primary/35 p-5 sm:p-6 md:grid-cols-[220px_1fr] md:pl-16">
              <div className="absolute left-[-1px] top-7 hidden h-12 w-12 items-center justify-center rounded-full border border-slate-700 bg-primary md:flex">
                <FaBriefcase className="text-accent" size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-accent">{job.period}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-400"><FaMapMarkerAlt size={12} />{job.location}</p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{job.title}</h3>
                <p className="mt-1 font-semibold text-slate-200">{job.company}</p>
                <p className="mt-1 text-sm text-slate-500">{job.department}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm leading-6 text-slate-300 before:mr-2 before:text-accent before:content-['•']">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
