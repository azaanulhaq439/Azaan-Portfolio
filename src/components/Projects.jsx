import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { caseStudies } from '../data/caseStudies'

const baseUrl = import.meta.env.BASE_URL

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Product & Delivery</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Selected Case Studies</h2>
          <p className="mt-4 leading-7 text-slate-400">Anonymized examples of product delivery, Agile coordination, technical evaluation, and reporting work.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {caseStudies.map((study, index) => (
            <article key={study.slug} className="group flex h-full flex-col border-t border-slate-700 py-6 transition-colors hover:border-accent/70">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">0{index + 1} <span className="mx-1 text-slate-600">/</span> {study.category}</p>
              <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">{study.title}</h3>
              <p className="mt-3 max-w-xl flex-1 text-sm leading-6 text-slate-300">{study.summary}</p>
              <a
                href={`${baseUrl}case-studies/${study.slug}/`}
                className="mt-6 inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-accent transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Read case study <FaArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}