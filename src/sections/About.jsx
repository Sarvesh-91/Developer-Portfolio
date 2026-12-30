import { motion, useReducedMotion } from 'framer-motion'

import {
  GraduationCap,
  Code2,
  MapPin,
  Calendar,
  Download,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from 'lucide-react'

import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'

import {
  personalInfo,
  education,
} from '../data/portfolio'

function About() {
  const reduceMotion = useReducedMotion()

  const interests = [
    'Full Stack Development',
    'Software Quality Assurance',
    'Test Automation',
    'Artificial Intelligence',
    'REST API Development',
    'Database Management',
  ]

  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 md:py-20"
    >
      <Container>

        <SectionHeading
          label="Get to know me"
          title="About Me"
          description="My background, professional interests and passion for technology."
        />

        {/* Main About Layout */}

        <div className="
          grid items-start gap-6
          lg:grid-cols-[0.8fr_1.2fr]
          lg:gap-10
        ">

          {/* Profile Card */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-7 text-center">

              {/* Professional Initials - No Photo */}

              <div className="
                mx-auto mb-6 flex h-28 w-28
                items-center justify-center
                rounded-3xl bg-gradient-to-br
                from-violet-600 to-cyan-500
                shadow-xl shadow-violet-500/20
              ">
                <span className="text-5xl font-bold text-white">
                  {personalInfo.initials || 'SD'}
                </span>
              </div>

              <h3 className="text-2xl font-bold md:text-3xl">
                {personalInfo.name}
              </h3>

              <p className="
                mt-3 font-medium text-violet-600
                dark:text-violet-400
              ">
                {personalInfo.title}
              </p>

              <div className="
                mt-4 flex items-center justify-center
                gap-2 text-sm text-slate-600
                dark:text-slate-400
              ">
                <MapPin size={16} />
                {personalInfo.location}
              </div>

              {/* Availability Status */}

              {personalInfo.availableForWork && (
                <div className="
                  mx-auto mt-5 inline-flex items-center
                  gap-2 rounded-full
                  border border-emerald-500/20
                  bg-emerald-500/10 px-4 py-2
                  text-sm text-emerald-600
                  dark:text-emerald-400
                ">
                  <span className="relative flex h-2.5 w-2.5">

                    <span className="
                      absolute inline-flex h-full w-full
                      animate-ping rounded-full
                      bg-emerald-400 opacity-75
                      motion-reduce:animate-none
                    " />

                    <span className="
                      relative inline-flex h-2.5 w-2.5
                      rounded-full bg-emerald-500
                    " />

                  </span>

                  Available for work
                </div>
              )}

              {/* Resume Download */}

              <motion.a
                whileHover={
                  reduceMotion ? undefined : { scale: 1.03 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.97 }
                }
                href={personalInfo.resume}
                download
                className="
                  mt-6 flex w-full items-center
                  justify-center gap-2 rounded-xl
                  bg-gradient-to-r
                  from-violet-600 to-purple-600
                  px-5 py-3.5 font-semibold text-white
                  shadow-lg shadow-violet-500/20
                  hover:shadow-violet-500/40
                "
              >
                <Download size={18} />
                Download Resume
              </motion.a>

            </GlassCard>
          </motion.div>

          {/* Personal Introduction */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >

            <div className="
              inline-flex items-center gap-2
              rounded-full border border-violet-500/20
              bg-violet-500/10 px-4 py-2
              text-sm font-medium text-violet-600
              dark:text-violet-400
            ">
              <Sparkles size={16} />
              Developer • QA • AI Enthusiast
            </div>

            <h3 className="
              text-3xl font-bold leading-tight
              md:text-4xl
            ">
              Building reliable and{' '}

              <span className="
                bg-gradient-to-r
                from-violet-500 to-cyan-500
                bg-clip-text text-transparent
              ">
                intelligent digital experiences.
              </span>
            </h3>

            <p className="
              text-base leading-relaxed
              text-slate-600 dark:text-slate-400
              md:text-lg
            ">
              {personalInfo.description}
            </p>

            <p className="
              leading-relaxed text-slate-600
              dark:text-slate-400
            ">
              I enjoy developing modern web applications,
              solving technical problems and ensuring
              software quality through structured testing.
              My internship experience has helped me
              understand real-world software development
              and testing workflows.
            </p>

            <p className="
              leading-relaxed text-slate-600
              dark:text-slate-400
            ">
              I am currently seeking opportunities in
              software development, quality assurance
              and AI-driven application development
              where I can contribute, learn and grow
              professionally.
            </p>

            {/* Education Card */}

            <GlassCard className="p-5">

              <div className="flex items-start gap-4">

                <div className="
                  flex h-14 w-14 shrink-0
                  items-center justify-center
                  rounded-2xl bg-violet-500/10
                  text-violet-500
                ">
                  <GraduationCap size={28} />
                </div>

                <div className="min-w-0 flex-1">

                  <p className="
                    mb-2 text-xs font-semibold
                    uppercase tracking-widest
                    text-violet-500
                  ">
                    Education
                  </p>

                  <h4 className="text-xl font-bold">
                    {education.degree}
                  </h4>

                  <p className="
                    mt-1 font-medium text-violet-600
                    dark:text-violet-400
                  ">
                    {education.specialization}
                  </p>

                  <p className="
                    mt-3 text-sm text-slate-600
                    dark:text-slate-400
                  ">
                    {education.institution}
                  </p>

                  <div className="
                    mt-4 flex flex-wrap
                    items-center gap-3
                  ">

                    <span className="
                      inline-flex items-center gap-2
                      rounded-lg bg-slate-100
                      px-3 py-2 text-sm text-slate-700
                      dark:bg-slate-800
                      dark:text-slate-300
                    ">
                      <Calendar size={15} />
                      Class of {education.graduationYear}
                    </span>

                    <span className="
                      rounded-lg bg-violet-500/10
                      px-3 py-2 text-sm font-semibold
                      text-violet-600 dark:text-violet-400
                    ">
                      CGPA: {education.cgpa}
                    </span>

                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Contact Button */}

            <a
              href="#contact"
              className="
                inline-flex items-center gap-2
                font-semibold text-violet-600
                transition-colors hover:text-cyan-500
                dark:text-violet-400
              "
            >
              Let's Connect
              <ArrowRight size={18} />
            </a>

          </motion.div>
        </div>

        {/* Professional Interests */}

        <div className="mt-8">

          <GlassCard className="p-6">

            <div className="mb-5 flex items-center gap-3">

              <div className="
                rounded-xl bg-violet-500/10
                p-3 text-violet-500
              ">
                <Code2 size={24} />
              </div>

              <div>

                <h3 className="text-xl font-bold">
                  Professional Interests
                </h3>

                <p className="
                  mt-1 text-sm text-slate-600
                  dark:text-slate-400
                ">
                  Areas I enjoy learning and working in.
                </p>

              </div>
            </div>

            <div className="
              grid gap-3 sm:grid-cols-2 lg:grid-cols-3
            ">

              {interests.map((interest, index) => (
                <motion.div
                  key={interest}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 15 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                  className="
                    flex items-center gap-3
                    rounded-xl border border-slate-200
                    bg-slate-50/70 p-4
                    transition-colors
                    hover:border-violet-500/40
                    dark:border-slate-800
                    dark:bg-slate-950/40
                  "
                >

                  <CheckCircle
                    size={18}
                    className="shrink-0 text-violet-500"
                  />

                  <span className="
                    text-sm font-medium text-slate-700
                    dark:text-slate-300
                  ">
                    {interest}
                  </span>

                </motion.div>
              ))}

            </div>
          </GlassCard>
        </div>

      </Container>
    </section>
  )
}

export default About