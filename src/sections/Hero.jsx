import { motion, useReducedMotion } from 'framer-motion'

import {
  ArrowUpRight,
  ArrowDown,
  Download,
  MapPin,
  Code2,
  Database,
  BrainCircuit,
  GraduationCap,
  Briefcase,
  Layers,
} from 'lucide-react'

import Container from '../components/Container'
import Button from '../components/Button'
import GlassCard from '../components/GlassCard'
import SocialLinks from '../components/SocialLinks'

import { useTypingEffect } from '../hooks/useTypingEffect'

import {
  personalInfo,
  projects,
} from '../data/portfolio'

const stats = [
  {
    icon: Layers,
    value: String(projects.length).padStart(2, '0'),
    label: 'Featured Projects',
  },
  {
    icon: GraduationCap,
    value: personalInfo.cgpa,
    label: 'Academic CGPA',
  },
  {
    icon: Briefcase,
    value: personalInfo.internshipDuration,
    label: 'Internship Experience',
  },
]

function Hero() {
  const typedText = useTypingEffect(personalInfo.roles)

  const reduceMotion = useReducedMotion()

  const floatingAnimation = (delay = 0) => ({
    animate: reduceMotion
      ? { y: 0 }
      : { y: [0, -12, 0] },

    transition: {
      duration: 4,
      repeat: reduceMotion ? 0 : Infinity,
      ease: 'easeInOut',
      delay,
    },
  })

  return (
    <section
      id="home"
      className="
        relative flex min-h-[calc(100svh-80px)]
        items-center overflow-hidden
        py-16 lg:py-24
      "
    >
      <Container>
        <div
          className="
            grid items-center gap-16
            lg:grid-cols-2 lg:gap-12
          "
        >
          {/* Left Side: Professional Introduction */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ duration: 0.7 }}
            className="text-center lg:text-left"
          >
            {/* Availability Badge */}
            {personalInfo.availableForWork && (
              <div
                className="
                  mb-7 inline-flex items-center
                  gap-3 rounded-full
                  border border-emerald-500/20
                  bg-emerald-500/10
                  px-4 py-2 text-sm font-medium
                  text-emerald-700
                  dark:text-emerald-400
                "
              >
                <span className="availability-dot" />

                Open to opportunities
              </div>
            )}

            {/* Main Heading */}
            <h1
              className="
                text-4xl font-extrabold
                leading-tight tracking-tight
                sm:text-5xl lg:text-6xl
                xl:text-7xl
              "
            >
              Hi, I'm

              <span className="gradient-text mt-2 block">
                {personalInfo.name}
              </span>
            </h1>

            {/* Animated Professional Titles */}
            <div
              className="
                mt-6 min-h-[72px]
                text-xl font-semibold
                text-violet-600
                sm:text-2xl lg:text-3xl
                dark:text-violet-400
              "
            >
              <span aria-hidden="true">
                {typedText}

                {!reduceMotion && (
                  <span className="typing-cursor">
                    |
                  </span>
                )}
              </span>

              <span className="sr-only">
                {personalInfo.title}
              </span>
            </div>

            {/* Description */}
            <p
              className="
                mx-auto mt-2 max-w-xl
                text-base leading-relaxed
                text-slate-600 sm:text-lg
                lg:mx-0
                dark:text-slate-400
              "
            >
              {personalInfo.description}
            </p>

            {/* Location */}
            <div
              className="
                mt-5 flex items-center
                justify-center gap-2
                text-sm text-slate-500
                lg:justify-start
                dark:text-slate-400
              "
            >
              <MapPin
                size={17}
                className="text-violet-500"
              />

              {personalInfo.location}
            </div>

            {/* Main Buttons */}
            <div
              className="
                mt-8 flex flex-wrap
                justify-center gap-4
                lg:justify-start
              "
            >
              <Button href="#projects">
                View Projects
                <ArrowUpRight size={19} />
              </Button>

              <Button
                href={personalInfo.resume}
                variant="secondary"
                download
              >
                <Download size={18} />
                Download CV
              </Button>
            </div>

            {/* Contact and Social Links */}
            <div
              className="
                mt-7 flex flex-wrap
                items-center justify-center
                gap-4 lg:justify-start
              "
            >
              <SocialLinks />

              <span
                className="
                  hidden h-8 w-px
                  bg-slate-300 sm:block
                  dark:bg-slate-700
                "
              />

              <a
                href="#contact"
                className="
                  inline-flex items-center gap-2
                  text-sm font-semibold
                  text-violet-600
                  hover:underline
                  dark:text-violet-400
                "
              >
                Contact Me
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Animated Developer Logo */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="
              relative mx-auto flex
              min-h-[340px] w-full
              max-w-[500px]
              items-center justify-center
              sm:min-h-[440px]
            "
          >
            {/* Outer Decorative Circle */}
            <motion.div
              animate={
                reduceMotion
                  ? { rotate: 0 }
                  : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: reduceMotion ? 0 : Infinity,
                ease: 'linear',
              }}
              className="
                absolute h-[260px] w-[260px]
                rounded-full border
                border-dashed border-violet-500/30
                sm:h-[390px] sm:w-[390px]
              "
            />

            {/* Developer Logo Wrapper */}
            <div
              className="
                relative h-[220px] w-[220px]
                sm:h-[320px] sm:w-[320px]
              "
            >
              <div className="profile-ring-glow" />

              <div className="profile-ring" />

              <div
                className="
                  relative h-full w-full
                  overflow-hidden rounded-full
                  border-4 border-slate-100
                  bg-slate-200
                  dark:border-slate-950
                  dark:bg-slate-900
                "
              >
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                  <span className="gradient-text text-7xl font-extrabold sm:text-9xl">
                    {personalInfo.initials}
                  </span>
                  <span className="mt-3 text-xs font-semibold tracking-[0.3em] text-slate-600 dark:text-slate-400">
                    DEVELOPER
                  </span>
                </div>
              </div>
            </div>

            {/* Floating React Card */}
            <motion.div
              {...floatingAnimation(0)}
              className="
                glass-card absolute
                left-0 top-6 z-10
                flex items-center gap-2
                rounded-xl px-3 py-3
                shadow-xl sm:left-2 sm:top-12
                sm:px-4
              "
            >
              <Code2
                size={22}
                className="text-violet-500"
              />

              <div>
                <p className="text-xs font-bold sm:text-sm">
                  Full Stack
                </p>

                <p
                  className="
                    text-[10px] text-slate-500
                    dark:text-slate-400
                  "
                >
                  React & MERN
                </p>
              </div>
            </motion.div>

            {/* Floating AI Card */}
            <motion.div
              {...floatingAnimation(0.8)}
              className="
                glass-card absolute
                right-0 top-16 z-10
                flex items-center gap-2
                rounded-xl px-3 py-3
                shadow-xl sm:top-20
                sm:px-4
              "
            >
              <BrainCircuit
                size={23}
                className="text-cyan-500"
              />

              <div>
                <p className="text-xs font-bold sm:text-sm">
                  AI & Python
                </p>

                <p
                  className="
                    text-[10px] text-slate-500
                    dark:text-slate-400
                  "
                >
                  AI Solutions
                </p>
              </div>
            </motion.div>

            {/* Floating Database Card */}
            <motion.div
              {...floatingAnimation(1.5)}
              className="
                glass-card absolute
                bottom-5 right-0 z-10
                flex items-center gap-2
                rounded-xl px-3 py-3
                shadow-xl sm:bottom-12
                sm:right-2 sm:px-4
              "
            >
              <Database
                size={22}
                className="text-emerald-500"
              />

              <div>
                <p className="text-xs font-bold sm:text-sm">
                  Database
                </p>

                <p
                  className="
                    text-[10px] text-slate-500
                    dark:text-slate-400
                  "
                >
                  MongoDB & SQL
                </p>
              </div>
            </motion.div>

            {/* Floating QA Card */}
            <motion.div
              {...floatingAnimation(2)}
              className="
                glass-card absolute
                bottom-10 left-0 z-10
                flex items-center gap-2
                rounded-xl px-3 py-3
                shadow-xl sm:bottom-16
                sm:px-4
              "
            >
              <Briefcase
                size={22}
                className="text-blue-500"
              />

              <div>
                <p className="text-xs font-bold sm:text-sm">
                  Software QA
                </p>

                <p
                  className="
                    text-[10px] text-slate-500
                    dark:text-slate-400
                  "
                >
                  Factorial24
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Professional Statistics */}
        <div
          className="
            mx-auto mt-16 grid
            max-w-5xl grid-cols-1
            gap-4 sm:grid-cols-3
          "
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <GlassCard
                key={stat.label}
                delay={index * 0.12}
                className="text-center"
              >
                <Icon
                  size={27}
                  className="
                    mx-auto mb-3
                    text-violet-500
                  "
                />

                <p className="gradient-text text-3xl font-bold">
                  {stat.value}
                </p>

                <p
                  className="
                    mt-2 text-sm text-slate-600
                    dark:text-slate-400
                  "
                >
                  {stat.label}
                </p>
              </GlassCard>
            )
          })}
        </div>

        {/* Scroll Down Indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          animate={
            reduceMotion
              ? { y: 0 }
              : { y: [0, 8, 0] }
          }
          transition={{
            duration: 1.8,
            repeat: reduceMotion ? 0 : Infinity,
          }}
          className="
            mx-auto mt-10 flex h-11 w-11
            items-center justify-center
            rounded-full border
            border-violet-500/30
            text-violet-500
            transition-colors
            hover:bg-violet-500/10
          "
        >
          <ArrowDown size={21} />
        </motion.a>
      </Container>
    </section>
  )
}

export default Hero
