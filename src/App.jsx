
import { Toaster } from 'react-hot-toast'

import AnimatedBackground from './components/AnimatedBackground'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Container from './components/Container'
import SectionHeading from './components/SectionHeading'
import GlassCard from './components/GlassCard'

import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

import {
  personalInfo,
  skills,
} from './data/portfolio'

function App() {
  return (
    <div className="relative isolate min-h-screen">

      {/* Live Particle Background */}

      <AnimatedBackground />

      {/* Scroll Progress */}

      <ScrollProgress />

      {/* Toast Notifications */}

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#0f172a',
            color: '#ffffff',
            border: '1px solid #334155',
            borderRadius: '12px',
            padding: '14px 18px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#ffffff',
            },
          },
        }}
      />

      {/* Professional Navigation */}

      <Navbar />

      <main>

        {/* Phase 3: Hero */}

        <Hero />

        {/* Phase 5: About and Education */}

        <About />

        {/* Phase 6: Internship Experience */}

        <Experience />

        {/* Phase 7: Technical Skills */}

        <section
          id="skills"
          className="relative scroll-mt-24 py-24"
        >
          <Container>

            <SectionHeading
              label="My technical toolkit"
              title="Technical Skills"
              description="Technologies and tools I use to build and test applications."
            />

            <div className="
              grid gap-5
              sm:grid-cols-2 lg:grid-cols-3
            ">
              {Object.entries(skills).map(
                ([category, items], index) => (
                  <GlassCard
                    key={category}
                    delay={index * 0.08}
                  >
                    <h3 className="
                      mb-4 text-lg
                      font-bold capitalize
                    ">
                      {category}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <span
                          key={skill}
                          className="
                            rounded-lg
                            border border-violet-500/20
                            bg-violet-500/10
                            px-3 py-2 text-sm
                            text-violet-700
                            dark:text-violet-300
                          "
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                )
              )}
            </div>

          </Container>
        </section>

        {/* Phase 4: Featured Projects */}

        <Projects />

        {/* Phase 8: Certifications */}

        <Certifications />

        {/* Phase 9: Professional Contact Form */}

        <Contact />

      </main>

      {/* Professional Footer */}

      <footer className="
        relative border-t border-slate-200
        py-8 dark:border-slate-800
      ">
        <Container>

          <div className="
            flex flex-col items-center
            justify-between gap-4
            text-center sm:flex-row
          ">
            <p className="
              text-sm text-slate-500
              dark:text-slate-400
            ">
              © {new Date().getFullYear()}{' '}
              {personalInfo.name}.
              All rights reserved.
            </p>

            <p className="
              text-sm text-slate-500
              dark:text-slate-400
            ">
              Built with React, Tailwind CSS
              & Framer Motion.
            </p>
          </div>

        </Container>
      </footer>

    </div>
  )
}

export default App

