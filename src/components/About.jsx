import React from 'react'
import { FaListUl, FaSyncAlt, FaProjectDiagram, FaUsers } from 'react-icons/fa'

const focusAreas = [
  {
    icon: FaListUl,
    title: 'Product & Requirements',
    description: 'Requirements analysis, user stories, backlog management, and acceptance criteria.'
  },
  {
    icon: FaSyncAlt,
    title: 'Agile & Delivery',
    description: 'Scrum, Kanban, Jira, sprint tracking, release coordination, and delivery visibility.'
  },
  {
    icon: FaProjectDiagram,
    title: 'Technical Understanding',
    description: 'APIs, software development, automation, system integration, and technical analysis.'
  },
  {
    icon: FaUsers,
    title: 'Stakeholder Collaboration',
    description: 'Cross-functional communication, vendor coordination, walkthroughs, and UAT.'
  }
]

export default function About() {
  return (
    <section id="about" className="section-padding border-t border-slate-800/60">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">About Me</p>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            Building Digital Products Through Technology, Collaboration & Execution
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="space-y-5 text-base leading-7 text-slate-300">
            <p>
              I am a Computer Science graduate and technology professional currently working at United Bank Limited (UBL), where I contribute to digital product delivery, Agile coordination, requirements analysis, and technology-driven initiatives.
            </p>
            <p>
              My experience combines software development, product delivery, business collaboration, and operational automation. I work with cross-functional teams to translate business requirements into actionable tasks, coordinate testing and releases, track delivery progress, and support practical digital solutions.
            </p>
            <p>
              I am particularly interested in Product Management and Project Management, where I can combine technical understanding, structured execution, and business-oriented thinking to deliver meaningful outcomes.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map(({ icon: Icon, title, description }) => (
              <article key={title} className="card">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Icon size={16} />
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
