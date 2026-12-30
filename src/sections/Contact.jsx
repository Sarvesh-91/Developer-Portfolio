
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  Briefcase,
  Send,
  Loader2,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react'

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
} from 'react-icons/fa'

import emailjs from '@emailjs/browser'
import toast from 'react-hot-toast'

import { personalInfo } from '../data/portfolio'

const initialForm = {
  from_name: '',
  from_email: '',
  subject: '',
  message: '',
}

const inputClass = `
  w-full rounded-xl
  border border-slate-200
  bg-slate-50/80
  px-4 py-3
  text-sm text-slate-900
  outline-none
  transition-all duration-300
  placeholder:text-slate-400
  focus:border-violet-500
  focus:ring-2 focus:ring-violet-500/20
  dark:border-slate-700
  dark:bg-slate-950/60
  dark:text-white
`

function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (loading) return

    const cleanData = Object.fromEntries(
      Object.entries(formData).map(
        ([key, value]) => [key, value.trim()]
      )
    )

    if (Object.values(cleanData).some((value) => !value)) {
      toast.error('Please complete all fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(cleanData.from_email)) {
      toast.error('Please enter a valid email address.')
      return
    }

    if (cleanData.message.length < 10) {
      toast.error('Please enter at least 10 characters.')
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      toast.error('Email service is not configured.')
      return
    }

    setLoading(true)

    try {
      await emailjs.send(
        serviceId,
        templateId,
        cleanData,
        {
          publicKey,
          limitRate: {
            id: 'portfolio-contact',
            throttle: 10000,
          },
        }
      )

      toast.success('Message sent successfully!')

      setFormData(initialForm)
    } catch (error) {
      console.error('EmailJS error:', error)

      toast.error(
        'Unable to send message. Please try again or email me directly.'
      )
    } finally {
      setLoading(false)
    }
  }

  const contactDetails = [
    {
      icon: Mail,
      title: 'Email Address',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: MapPin,
      title: 'Location',
      value: personalInfo.location,
    },
    {
      icon: Briefcase,
      title: 'Availability',
      value: personalInfo.availableForWork
        ? 'Open to opportunities'
        : 'Currently unavailable',
    },
  ]

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: personalInfo.socialLinks.github,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: personalInfo.socialLinks.linkedin,
  },
  {
    icon: Mail,
    label: 'Email',
    href: `mailto:${personalInfo.email}`,
  },
]

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="
            mb-5 inline-flex items-center gap-2
            rounded-full border border-violet-500/20
            bg-violet-500/10 px-4 py-2
            text-sm font-medium text-violet-500
          ">
            <MessageSquare size={17} />
            Let's Connect
          </div>

          <h2 className="
            text-4xl font-bold
            text-slate-900 dark:text-white
            md:text-5xl
          ">
            Get In{' '}
            <span className="
              bg-gradient-to-r
              from-violet-500 via-blue-500 to-cyan-400
              bg-clip-text text-transparent
            ">
              Touch
            </span>
          </h2>

          <p className="
            mx-auto mt-5 max-w-2xl
            leading-relaxed text-slate-600
            dark:text-slate-400
          ">
            Have a project, job opportunity or something
            to discuss? Feel free to reach out.
            I would love to hear from you.
          </p>
        </motion.div>

        <div className="
          grid items-start gap-8
          lg:grid-cols-[0.9fr_1.1fr]
        ">

          {/* Contact Information */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              rounded-3xl border border-slate-200
              bg-white/80 p-6 shadow-xl
              backdrop-blur-xl
              dark:border-slate-800
              dark:bg-slate-900/80
              md:p-8
            "
          >
            <h3 className="
              mb-4 text-2xl font-bold
              text-slate-900 dark:text-white
            ">
              Let's Work Together
            </h3>

            <p className="
              mb-8 leading-7 text-slate-600
              dark:text-slate-400
            ">
              I am open to opportunities in full stack
              development, software quality assurance,
              test automation and AI-powered application
              development.
            </p>

            <div className="space-y-5">
              {contactDetails.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="
                      flex items-center gap-4
                      rounded-2xl border border-slate-200
                      bg-slate-50/80 p-4
                      dark:border-slate-800
                      dark:bg-slate-950/50
                    "
                  >
                    <div className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-xl bg-violet-500/10
                      text-violet-500
                    ">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="
                        mb-1 text-sm font-semibold
                        text-slate-900 dark:text-white
                      ">
                        {item.title}
                      </p>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="
                            break-all text-sm
                            text-slate-600
                            hover:text-violet-500
                            dark:text-slate-400
                          "
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="
                          text-sm text-slate-600
                          dark:text-slate-400
                        ">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Availability */}

            {personalInfo.availableForWork && (
              <div className="
                mt-7 flex items-center gap-3
                rounded-xl border border-emerald-500/20
                bg-emerald-500/10 p-4
              ">
                <span className="
                  h-3 w-3 shrink-0 animate-pulse
                  rounded-full bg-emerald-500
                " />

                <p className="
                  text-sm font-medium
                  text-emerald-600 dark:text-emerald-400
                ">
                  Available for full-time opportunities
                </p>
              </div>
            )}

            {/* Social Links */}

            <div className="
              mt-8 border-t border-slate-200
              pt-6 dark:border-slate-800
            ">
              <h4 className="
                mb-4 font-semibold
                text-slate-900 dark:text-white
              ">
                Connect With Me
              </h4>

              <div className="flex flex-wrap gap-3">
                {socialLinks
                  .filter((item) => item.href)
                  .map((item) => {
                    const Icon = item.icon

                    return (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        target={
                          item.href.startsWith('mailto:')
                            ? undefined
                            : '_blank'
                        }
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        title={item.label}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.95 }}
                        className="
                          flex h-12 w-12 items-center
                          justify-center rounded-xl
                          border border-slate-200
                          bg-slate-50
                          text-slate-700
                          transition-colors
                          hover:border-violet-500
                          hover:text-violet-500
                          dark:border-slate-700
                          dark:bg-slate-950
                          dark:text-slate-300
                        "
                      >
                        <Icon size={21} />
                      </motion.a>
                    )
                  })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              rounded-3xl border border-slate-200
              bg-white/80 p-6 shadow-xl
              backdrop-blur-xl
              dark:border-slate-800
              dark:bg-slate-900/80
              md:p-8
            "
          >
            <h3 className="
              mb-2 text-2xl font-bold
              text-slate-900 dark:text-white
            ">
              Send a Message
            </h3>

            <p className="
              mb-7 text-sm text-slate-600
              dark:text-slate-400
            ">
              Fill out the form below to contact me.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">

                {/* Full Name */}

                <div>
                  <label
                    htmlFor="from_name"
                    className="
                      mb-2 block text-sm font-medium
                      text-slate-700 dark:text-slate-300
                    "
                  >
                    Full Name *
                  </label>

                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={formData.from_name}
                    onChange={handleChange}
                    maxLength={100}
                    disabled={loading}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Email */}

                <div>
                  <label
                    htmlFor="from_email"
                    className="
                      mb-2 block text-sm font-medium
                      text-slate-700 dark:text-slate-300
                    "
                  >
                    Email Address *
                  </label>

                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={formData.from_email}
                    onChange={handleChange}
                    maxLength={254}
                    disabled={loading}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}

              <div>
                <label
                  htmlFor="subject"
                  className="
                    mb-2 block text-sm font-medium
                    text-slate-700 dark:text-slate-300
                  "
                >
                  Subject *
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Job opportunity or project inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={150}
                  disabled={loading}
                  required
                  className={inputClass}
                />
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="message"
                  className="
                    mb-2 block text-sm font-medium
                    text-slate-700 dark:text-slate-300
                  "
                >
                  Message *
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  minLength={10}
                  maxLength={2000}
                  disabled={loading}
                  required
                  className={`${inputClass} resize-y`}
                />

                <p className="
                  mt-1 text-right text-xs
                  text-slate-500
                ">
                  {formData.message.length}/2000
                </p>
              </div>

              {/* Submit Button */}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={
                  loading ? {} : { scale: 1.02 }
                }
                whileTap={
                  loading ? {} : { scale: 0.98 }
                }
                className="
                  flex w-full items-center
                  justify-center gap-3 rounded-xl
                  bg-gradient-to-r
                  from-violet-600 to-blue-600
                  px-6 py-4 font-semibold text-white
                  shadow-lg shadow-violet-500/20
                  transition-all
                  hover:shadow-violet-500/40
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {loading ? (
                  <>
                    <Loader2
                      size={20}
                      className="animate-spin"
                    />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={19} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="
                text-center text-xs
                leading-relaxed text-slate-500
                dark:text-slate-400
              ">
                Your details will only be used to respond
                to your inquiry.
              </p>
            </form>

            <a
              href={`mailto:${personalInfo.email}`}
              className="
                mt-5 flex items-center justify-center
                gap-2 text-sm font-medium
                text-violet-500 hover:text-violet-400
              "
            >
              Prefer direct email?
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
