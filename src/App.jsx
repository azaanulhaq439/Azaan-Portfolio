import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechnicalProjects from './components/TechnicalProjects'
import CaseStudyPage from './components/CaseStudyPage'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { caseStudies } from './data/caseStudies'

const baseUrl = import.meta.env.BASE_URL

function App() {
  const route = window.location.pathname.startsWith(baseUrl)
    ? `/${window.location.pathname.slice(baseUrl.length)}`
    : window.location.pathname
  const study = caseStudies.find((item) => route === `/case-studies/${item.slug}` || route === `/case-studies/${item.slug}/`)

  return (
    <div className="min-h-screen bg-primary text-slate-100">
      <Navbar />
      {study ? (
        <CaseStudyPage study={study} />
      ) : (
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <TechnicalProjects />
          <Skills />
          <Education />
          <Contact />
        </main>
      )}
      <Footer />
    </div>
  )
}

export default App
