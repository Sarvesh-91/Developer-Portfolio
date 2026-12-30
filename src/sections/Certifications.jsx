import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import CertificateCard from '../components/CertificateCard'
import { certifications } from '../data/portfolio'

function Certifications() {
  return (
    <section
  id="certifications"
  className="relative scroll-mt-24 py-24 md:py-32"
>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <div className="
            mb-5 inline-flex items-center gap-2
            rounded-full border border-violet-500/20
            bg-violet-500/10 px-4 py-2
            text-sm font-medium text-violet-500
          ">
            <Award size={17} />
            Professional Credentials
          </div>

          <h2 className="
            mb-5 text-4xl font-bold
            text-slate-900 dark:text-white
            md:text-5xl
          ">
            Certifications &{' '}
            <span className="
              bg-gradient-to-r
              from-violet-500 to-cyan-500
              bg-clip-text text-transparent
            ">
              Achievements
            </span>
          </h2>

          <p className="
            mx-auto max-w-2xl text-lg
            text-slate-600 dark:text-slate-400
          ">
            Professional certifications, technical training
            and industry experience that demonstrate my
            commitment to continuous learning.
          </p>

          <div className="
            mx-auto mt-6 inline-flex items-center gap-2
            rounded-full border border-violet-500/20
            bg-violet-500/10 px-5 py-2
            font-semibold text-violet-500
          ">
            <Award size={18} />
            {certifications.length} Credentials
          </div>
        </motion.div>

        <div className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        ">
          {certifications.map((certificate, index) => (
            <CertificateCard
              key={certificate.title}
              certificate={certificate}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certifications