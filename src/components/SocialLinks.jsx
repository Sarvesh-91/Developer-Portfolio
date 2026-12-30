
import { motion } from 'framer-motion'
import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from 'react-icons/fa'

import { Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

function SocialLinks({ className = '' }) {
  const links = [
    {
      name: 'GitHub',
      icon: Github,
      url: personalInfo.socialLinks.github,
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: personalInfo.socialLinks.linkedin,
    },
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:${personalInfo.email}`,
    },
  ]

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.filter((link) => link.url).map((link) => {
        const Icon = link.icon

        const isEmail = link.name === 'Email'

        return (
          <motion.a
            key={link.name}
            href={link.url}
            target={isEmail ? undefined : '_blank'}
            rel={isEmail ? undefined : 'noopener noreferrer'}
            aria-label={link.name}
            title={link.name}
            whileHover={{
              y: -4,
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="
              glass-card flex h-12 w-12
              items-center justify-center
              rounded-xl
              text-slate-600
              transition-colors
              hover:border-violet-500
              hover:text-violet-600
              dark:text-slate-300
              dark:hover:text-violet-400
            "
          >
            <Icon size={21} />
          </motion.a>
        )
      })}
    </div>
  )
}

export default SocialLinks
