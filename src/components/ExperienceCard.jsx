
import { motion } from 'framer-motion'
import {
  Briefcase,
  Clock,
  ShieldCheck,
  Code2,
} from 'lucide-react'

import ExperienceCard from '../components/ExperienceCard'
import { experience } from '../data/portfolio'

const highlights = [
  {
    icon: Clock,
    value: '7 Months',
    label: 'Industry Experience',
    color: 'text-violet-500',
    background: 'bg-violet-500/10',
  },
  {
    icon: ShieldCheck,
    value: 'Manual + API',
    label: 'Software Testing',
    color: 'text-cyan-500',
    background: 'bg-cyan-500/10',
  },
  {
    icon: Code2,
    value: 'Automation',
    label: 'Quality Engineering',
    color: 'text-emerald-500',
    background: 'bg-emerald-500/10',
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="
        relative scroll-mt-24
        px-5 py-24
        sm:px-8 lg:py-32
      "
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span
            className="
              text-sm font-semibold uppercase
              tracking-[0.25em]
              text-violet-600
              dark:text-violet-400
            "
          >
            My Professional Journey
          </span>

          <h2
            className="
              mt-4 bg-gradient-to-r
              from-violet-500 via-blue-500
              to-cyan-500
              bg-clip-text text-4xl
              font-bold text-transparent
              md:text-5xl
            "
          >
            Professional Experience
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-base leading-relaxed
              text-slate-600
              dark:text-slate-400
              md:text-lg
            "
          >
            Hands-on industry experience in software
            quality assurance, test automation and
            AI-enabled enterprise applications.
          </p>
        </motion.div>

        {/* Experience timeline */}

        <div className="relative">

          {/* Vertical timeline line */}

          <div
            className="
              absolute bottom-0 left-6 top-0
              hidden w-0.5
              bg-gradient-to-b
              from-violet-500
              via-blue-500
              to-cyan-500/20
              md:block
            "
          />

          {/* Timeline icon */}

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: 'spring',
              stiffness: 150,
            }}
            className="
              absolute left-0 top-8 z-10
              hidden h-12 w-12
              items-center justify-center
              rounded-full
              bg-gradient-to-br
              from-violet-600 to-blue-600
              text-white
              shadow-lg shadow-violet-500/30
              md:flex
            "
          >
            <Briefcase size={22} />
          </motion.div>

          <div className="md:ml-20">
            <ExperienceCard experience={experience} />
          </div>
        </div>

        {/* Experience highlights */}

        <div
          className="
            mt-12 grid gap-5
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {highlights.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -6 }}
                className="
                  rounded-2xl border
                  border-slate-200
                  bg-white/80 p-6
                  text-center backdrop-blur-xl
                  transition-colors
                  hover:border-violet-500/40
                  dark:border-slate-800
                  dark:bg-slate-900/80
                "
              >
                <div
                  className={`
                    mx-auto mb-4 flex
                    h-14 w-14 items-center
                    justify-center rounded-2xl
                    ${item.background}
                    ${item.color}
                  `}
                >
                  <Icon size={27} />
                </div>

                <h3
                  className="
                    text-2xl font-bold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {item.value}
                </h3>

                <p
                  className="
                    mt-2 text-sm text-slate-600
                    dark:text-slate-400
                  "
                >
                  {item.label}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
