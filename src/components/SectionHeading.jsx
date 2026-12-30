
import { motion } from 'framer-motion'

function SectionHeading({
  label,
  title,
  description,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12 text-center"
    >
      {label && (
        <p
          className="
            mb-3 text-sm font-semibold
            uppercase tracking-[0.25em]
            text-violet-600
            dark:text-violet-400
          "
        >
          {label}
        </p>
      )}

      <h2
        className="
          gradient-text text-3xl
          font-bold sm:text-4xl
          md:text-5xl
        "
      >
        {title}
      </h2>

      {description && (
        <p
          className="
            mx-auto mt-4 max-w-2xl
            text-base leading-relaxed
            text-slate-600
            dark:text-slate-400
          "
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeading
