import React, { useEffect } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { caseStudies } from '../data/caseStudies'

const baseUrl = import.meta.env.BASE_URL

function WorkflowDiagram({ stages }) {
  return (
    <figure className="my-10 rounded-xl border border-slate-700 bg-secondary/40 p-5 sm:p-7">
      <figcaption className="mb-5 text-sm font-semibold text-slate-200">Illustrative delivery workflow</figcaption>
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((stage, index) => (
          <li key={stage} className="relative flex min-h-20 items-center justify-center rounded-lg border border-slate-700 bg-primary px-3 py-4 text-center text-sm font-semibold text-white">
            <span className="absolute left-2 top-2 text-[10px] font-semibold text-accent">0{index + 1}</span>
            {stage}
          </li>
        ))}
      </ol>
    </figure>
  )
}

function IllustrativeDashboard() {
  const bars = [
    { label: 'Week 1', height: '45%' },
    { label: 'Week 2', height: '62%' },
    { label: 'Week 3', height: '54%' },
    { label: 'Week 4', height: '78%' },
    { label: 'Week 5', height: '68%' },
    { label: 'Week 6', height: '88%' }
  ]

  return (
    <figure className="my-10 rounded-xl border border-slate-700 bg-secondary/40 p-5 sm:p-7">
      <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-slate-200">Illustrative dashboard concept</span>
        <span className="rounded border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-200">Synthetic data only</span>
      </figcaption>
      <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <div className="grid grid-cols-2 gap-3">
          {[
            ['Digital activity', 'Sample view'],
            ['Product trend', 'Sample view'],
            ['Journey segment', 'Illustrative'],
            ['Reporting period', '6 weeks']
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-slate-700 bg-primary/80 p-3">
              <p className="text-xs text-slate-400">{label}</p>
              <p className="mt-2 text-sm font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-slate-700 bg-primary/80 p-4">
          <p className="mb-4 text-xs font-semibold text-slate-300">Illustrative activity trend</p>
          <div className="flex h-36 items-end justify-between gap-2 border-b border-l border-slate-700 px-2">
            {bars.map((bar) => (
              <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="w-full max-w-8 rounded-t bg-accent/70" style={{ height: bar.height }} />
                <span className="-mb-5 text-[9px] text-slate-500">{bar.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[11px] leading-5 text-slate-500">Illustrative layout only. Values do not represent UBL reporting or actual business performance.</p>
        </div>
      </div>
    </figure>
  )
}

function SectionContent({ section }) {
  return (
    <section className="border-t border-slate-800 py-7 sm:py-8">
      <h2 className="text-xl font-semibold text-white sm:text-2xl">{section.title}</h2>
      {section.body && <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{section.body}</p>}
      {section.items && (
        <ul className="mt-4 grid max-w-4xl gap-3 sm:grid-cols-2">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function CaseStudyPage({ study }) {
  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug)
  const previous = caseStudies[(currentIndex - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(currentIndex + 1) % caseStudies.length]

  useEffect(() => {
    document.title = `${study.title} | Azaan Ul Haq`
    document.querySelector('meta[name="description"]')?.setAttribute('content', study.summary)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${study.title} | Azaan Ul Haq`)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', study.summary)
  }, [study])

  return (
    <main className="case-study-enter min-h-screen px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-5xl">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-sm text-slate-400">
          <a href={`${baseUrl}#projects`} className="transition-colors hover:text-white">Projects</a>
          <span aria-hidden="true">/</span>
          <span className="truncate text-slate-200" aria-current="page">{study.title}</span>
        </nav>

        <header className="pb-10 sm:pb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-accent">{study.category}</p>
          <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white sm:text-5xl">{study.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{study.overview}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`${baseUrl}#projects`} className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><FaArrowLeft size={12} /> Back to Projects</a>
          </div>
        </header>

        <section className="border-y border-slate-800 py-7 sm:py-8">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">Project Overview</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">{study.summary}</p>
        </section>

        {study.workflow && <WorkflowDiagram stages={study.workflow} />}
        {study.dashboard && <IllustrativeDashboard />}

        <div>
          {study.sections.map((section) => <SectionContent key={section.title} section={section} />)}
        </div>

        <section className="border-t border-slate-800 py-7 sm:py-8">
          <h2 className="text-xl font-semibold text-white sm:text-2xl">Skills and Tools Used</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {study.tools.map((tool) => <li key={tool} className="rounded-md border border-slate-700 bg-secondary/60 px-3 py-1.5 text-xs font-medium text-slate-300">{tool}</li>)}
          </ul>
        </section>

        <nav aria-label="Case study navigation" className="mt-8 grid gap-3 border-t border-slate-800 pt-6 sm:grid-cols-2">
          <a href={`${baseUrl}case-studies/${previous.slug}/`} className="group rounded-lg border border-slate-700 p-4 transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <span className="flex items-center gap-2 text-xs text-slate-400"><FaArrowLeft size={10} /> Previous Case Study</span>
            <span className="mt-2 block text-sm font-semibold text-white group-hover:text-accent">{previous.title}</span>
          </a>
          <a href={`${baseUrl}case-studies/${next.slug}/`} className="group rounded-lg border border-slate-700 p-4 text-left transition-colors hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-right">
            <span className="flex items-center justify-start gap-2 text-xs text-slate-400 sm:justify-end">Next Case Study <FaArrowRight size={10} /></span>
            <span className="mt-2 block text-sm font-semibold text-white group-hover:text-accent">{next.title}</span>
          </a>
        </nav>
      </article>
    </main>
  )
}