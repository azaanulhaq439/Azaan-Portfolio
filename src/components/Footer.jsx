import React from 'react'
import { FaArrowUp, FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-primary">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-8 text-sm sm:px-6 md:flex-row lg:px-8">
        <p className="text-center text-slate-500 md:text-left">
          © {currentYear} Azaan Ul Haq. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/azaan-ul-haq/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 transition-colors hover:text-accent"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/azaanulhaq439"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-500 transition-colors hover:text-accent"
          >
            <FaGithub />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="ml-2 inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
          >
            Back to top <FaArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
