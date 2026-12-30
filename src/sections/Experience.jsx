import { motion } from 'framer-motion'
import {
  Briefcase,
  CalendarDays,
  MapPin,
  CheckCircle2,
  Code2,
  Database,
  ShieldCheck,
  BrainCircuit,
  Globe,
  Bug,
} from 'lucide-react'

const responsibilities = [
  {
    icon: ShieldCheck,
    title: 'Software Quality Assurance',
    description:
      'Performed functional, regression, smoke, integration and user acceptance testing for enterprise applications.',
  },
  {
    icon: Globe,
    title: 'REST API Testing',
    description:
      'Validated REST APIs using Postman, including positive and negative test scenarios, response codes and data validation.',
  },
  {
    icon: Database,
    title: 'Database Testing',
    description:
      'Performed backend data validation using PostgreSQL, SQL queries and pgAdmin.',
  },
  {
    icon: Code2,
    title: 'Test Automation',
    description:
      'Developed automated test scripts using Selenium, PyTest and Playwright with the Page Object Model approach.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & RAG Testing',
    description:
      'Worked on AI-enabled enterprise applications and evaluated Retrieval-Augmented Generation systems.',
  },
  {
    icon: Bug,
    title: 'Defect Management',
    description:
      'Identified, documented, reported and tracked software defects using Jira and collaborated with development teams.',
  },
]

const technologies = [
  'Manual Testing',
  'Selenium',
  'Playwright',
  'Python',
  'PyTest',
  'Postman',
  'PostgreSQL',
  'SQL',
  'Jira',
  'REST APIs',
  'RAG',
  'Git',
]

function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-500">
            Professional Journey
          </p>

          <h2 className="bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Internship Experience
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Hands-on industry experience in software quality
            assurance, test automation and AI-enabled
            enterprise applications.
          </p>
        </motion.div>

        {/* Main Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 md:p-10"
        >

          {/* Company Header */}
          <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 dark:border-slate-800 md:flex-row md:items-center md:justify-between">

            <div className="flex items-center gap-5">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/20">
                <Briefcase size={30} />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">
                  Factorial24
                </h3>

                <p className="mt-1 text-lg font-medium text-violet-600 dark:text-violet-400">
                  Software QA Intern
                </p>
              </div>

            </div>

            <div className="flex flex-col gap-3">

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={16} />
                Internship Completed
              </span>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CalendarDays size={17} />
                7 Months | 2026
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <MapPin size={17} />
                Pune, Maharashtra, India
              </div>

            </div>
          </div>

          {/* Experience Summary */}
          <div className="py-8">

            <h4 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
              Role Overview
            </h4>

            <p className="leading-8 text-slate-600 dark:text-slate-400">
              Completed a 7-month Software QA internship
              at Factorial24, contributing to enterprise
              application testing, REST API validation,
              database testing, test automation and
              AI-powered software quality assurance.
              Collaborated with developers to identify
              defects and improve application reliability.
            </p>

          </div>

          {/* Responsibilities */}
          <h4 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">
            Key Responsibilities
          </h4>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

            {responsibilities.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -5 }}
                  className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 transition-colors hover:border-violet-500/50 dark:border-slate-800 dark:bg-slate-950/50"
                >

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <Icon size={24} />
                  </div>

                  <h5 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h5>

                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                </motion.div>
              )
            })}

          </div>

          {/* Projects Worked On */}
          <div className="mt-10">

            <h4 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
              Projects Worked On
            </h4>

            <div className="grid gap-5 md:grid-cols-2">

              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6">

                <div className="mb-3 flex items-center gap-3 text-blue-600 dark:text-blue-400">
                  <Globe size={23} />

                  <h5 className="font-bold">
                    Enterprise AMS
                  </h5>
                </div>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Tested enterprise application modules,
                  ticket management workflows, dashboards,
                  user roles and business processes.
                </p>

              </div>

              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-6">

                <div className="mb-3 flex items-center gap-3 text-violet-600 dark:text-violet-400">
                  <BrainCircuit size={23} />

                  <h5 className="font-bold">
                    AI-Enabled AMS
                  </h5>
                </div>

                <p className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  Contributed to testing AI-powered
                  applications, RAG workflows, chatbot
                  responses and AI evaluation processes.
                </p>

              </div>

            </div>

          </div>

          {/* Technologies */}
          <div className="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">

            <h4 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">
              Tools & Technologies
            </h4>

            <div className="flex flex-wrap gap-3">

              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-violet-500/15 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-700 dark:text-violet-300"
                >
                  {technology}
                </span>
              ))}

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default Experience
