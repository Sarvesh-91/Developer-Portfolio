
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { ExternalLink, Monitor } from 'lucide-react'

function ProjectCard({ project, index = 0 }) {
  const [imageError, setImageError] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-lg transition-shadow hover:shadow-violet-500/20 dark:border-slate-800 dark:bg-slate-900/90"
    >
      {/* Project screenshot */}
      <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-950">
        {!imageError ? (
          <img
            src={project.image}
            alt={`${project.title} application preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Monitor size={48} className="text-violet-500" />
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          PROJECT {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Project information */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
          {project.title}
        </h3>

        <p className="mt-2 text-sm font-medium text-violet-600 dark:text-violet-400">
          {project.subtitle}
        </p>

        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-700 dark:text-violet-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project links */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-500 dark:border-slate-700 dark:text-slate-200"
              >
                <FaGithub size={18} />
                GitHub
              </a>
            )}
          </div>

          {!project.demo && (
            <p className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Monitor size={14} />
              Local application — No public live demo
            </p>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
