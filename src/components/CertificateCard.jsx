import { motion } from 'framer-motion'
import { Award, ExternalLink, FileText } from 'lucide-react'

function CertificateCard({ certificate, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-slate-200
        bg-white/80 p-6 backdrop-blur-xl
        shadow-lg transition-all
        hover:border-violet-500/60
        dark:border-white/10
        dark:bg-slate-900/80
      "
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="
          flex h-14 w-14 items-center justify-center
          rounded-xl bg-violet-500/10
          text-violet-500
        ">
          <Award size={28} />
        </div>

        <span className="
          rounded-full bg-emerald-500/10
          px-3 py-1 text-xs font-medium
          text-emerald-500
        ">
          Completed
        </span>
      </div>

      <h3 className="
        mb-2 text-xl font-bold
        text-slate-900 dark:text-white
      ">
        {certificate.title}
      </h3>

      {certificate.issuer && (
        <p className="mb-2 font-medium text-violet-500">
          {certificate.issuer}
        </p>
      )}

      <p className="
        mb-5 text-sm leading-relaxed
        text-slate-600 dark:text-slate-400
      ">
        {certificate.description}
      </p>

      {certificate.year && (
        <p className="mb-5 text-sm text-slate-500">
          Issued: {certificate.year}
        </p>
      )}

      <div className="
        mt-auto border-t border-slate-200 pt-5
        dark:border-white/10
      ">
        <a
          href={certificate.file}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex w-full items-center justify-center
            gap-2 rounded-xl
            bg-violet-600 px-4 py-3
            text-sm font-semibold text-white
            transition-all hover:bg-violet-700
          "
        >
          <FileText size={17} />
          View Certificate
          <ExternalLink size={15} />
        </a>
      </div>
    </motion.article>
  )
}

export default CertificateCard