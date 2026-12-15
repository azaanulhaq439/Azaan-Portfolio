import React from 'react'

const skillCategories = [
  { title: 'Product Management', skills: ['Product Thinking', 'Requirements Analysis', 'User Stories', 'Product Backlog', 'Functional Requirements', 'Customer Journey Understanding'] },
  { title: 'Project Management', skills: ['Project Coordination', 'Delivery Tracking', 'Release Planning', 'Risk & Dependency Tracking', 'Stakeholder Management', 'Vendor Coordination'] },
  { title: 'Agile & Collaboration', skills: ['Scrum', 'Kanban', 'Sprint Planning', 'Jira', 'Confluence', 'Azure DevOps'] },
  { title: 'Business Analysis & Testing', skills: ['Process Mapping', 'Requirements Documentation', 'UAT Coordination', 'Acceptance Criteria', 'Functional Testing Support'] },
  { title: 'Data & Analytics', skills: ['SQL', 'Excel', 'Tableau', 'Data Analysis'] },
  { title: 'Technical Skills', skills: ['JavaScript', 'React', 'Node.js', 'Express.js', 'Python', 'REST APIs', 'MongoDB', 'HTML/CSS', 'Tailwind CSS', 'Git'] }
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Capabilities</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Skills & Tools</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <article key={category.title} className="card">
              <h3 className="mb-5 border-b border-slate-700 pb-4 text-base font-semibold text-white">{category.title}</h3>
              <ul className="grid gap-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-slate-300 before:mr-2 before:text-accent before:content-['•']">{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
