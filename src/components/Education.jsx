import React from 'react'
import { FaGraduationCap, FaAward } from 'react-icons/fa'

const education = [
  { degree: 'Bachelor of Science in Computer Science (BSCS)', institution: 'Abdul Wali Khan University Mardan', period: '2020 – 2024' },
  { degree: 'Intermediate in Computer Science (ICS)', institution: 'Punjab College', period: '2018 – 2020' }
]

const certifications = [
  { title: 'Cyber Threat Management', issuer: 'Cisco Networking Academy', date: '2025' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', date: '2025' },
  { title: 'IT Specialist: JavaScript', issuer: 'Pearson VUE', date: '2024' },
  { title: 'Full Stack Development', issuer: 'NAVTTC', date: '2024' }
]

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Academic Background</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Education & Certifications</h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-3"><FaGraduationCap className="text-accent" /><h3 className="text-xl font-bold text-white">Education</h3></div>
            <div className="space-y-4">
              {education.map((edu) => (
                <article key={edu.degree} className="card">
                  <p className="text-xs font-semibold text-accent">{edu.period}</p>
                  <h4 className="mt-2 text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="mt-1 text-sm text-slate-400">{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 flex items-center gap-3"><FaAward className="text-accent" /><h3 className="text-xl font-bold text-white">Certifications</h3></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <article key={cert.title} className="card p-5">
                  <p className="text-xs font-semibold text-accent">{cert.date}</p>
                  <h4 className="mt-2 text-sm font-bold leading-6 text-white">{cert.title}</h4>
                  <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
