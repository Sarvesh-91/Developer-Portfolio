import { motion } from 'framer-motion'

function StatCard({
  icon: Icon,
  value,
  label,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay,
      }}
      whileHover={{ y: -6 }}
      className="
        group rounded-2xl
        border border-slate-200
        bg-white/80 p-5
        text-center backdrop-blur-xl
        transition-colors duration-300
        hover:border-violet-500/50
        dark:border-slate-800
        dark:bg-slate-900/80
      "
    >
      <div
        className="
          mx-auto mb-4 flex h-12 w-12
          items-center justify-center
          rounded-xl bg-violet-500/10
          text-violet-500
          transition-transform
          group-hover:scale-110
        "
      >
        <Icon size={24} />
      </div>

      <h3
        className="
          bg-gradient-to-r
          from-violet-500 to-cyan-500
          bg-clip-text text-2xl
          font-bold text-transparent
          md:text-3xl
        "
      >
        {value}
      </h3>

      <p
        className="
          mt-2 text-sm
          text-slate-600
          dark:text-slate-400
        "
      >
        {label}
      </p>
    </motion.div>
  )
}

export default StatCard