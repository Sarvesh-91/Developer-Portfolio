
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/portfolio'

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-500">
            My Work
          </p>

          <h2 className="bg-linear-to-r from-violet-500 to-cyan-500 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-600 dark:text-slate-400">
            Explore my full-stack and AI-powered applications,
            built using modern technologies to solve practical
            problems.
          </p>
        </motion.div>

        {/* Responsive project grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
