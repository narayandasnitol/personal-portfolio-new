import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const contactCards = [
  {
    icon: Mail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\D/g, '')}`,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Sylhet, Bangladesh',
    href: null,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/narayandasnitol',
    href: personalInfo.linkedin,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'narayandasnitol',
    href: personalInfo.github,
  },
]

const inputClass =
  'w-full px-4 py-2.5 rounded-lg bg-gray-50 dark:bg-navy-800 border border-gray-200 dark:border-navy-600 text-gray-900 dark:text-[#ccd6f6] placeholder-gray-400 dark:placeholder-[#8892b0]/60 focus:outline-none focus:ring-2 focus:ring-blue-600/40 dark:focus:ring-mint/30 focus:border-blue-600 dark:focus:border-mint transition-all text-sm'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(form.subject || `Portfolio Contact from ${form.name}`)
    const body = encodeURIComponent(
      `Hi Narayan,\n\nMy name is ${form.name} (${form.email}).\n\n${form.message}\n\nBest regards,\n${form.name}`
    )
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white dark:bg-navy-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="07" title="Get In Touch" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-gray-600 dark:text-[#8892b0] leading-relaxed mb-8 text-[15px]"
            >
              I'm currently open to new opportunities. Whether you have a project, a question, or
              just want to connect — my inbox is always open. I'll get back to you as soon as
              possible!
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-3">
              {contactCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="card-base p-4 hover:border-blue-600/40 dark:hover:border-mint/40 hover:shadow-md transition-all duration-300 group"
                >
                  <card.icon
                    size={18}
                    className="text-blue-600 dark:text-mint mb-2 group-hover:scale-110 transition-transform duration-200"
                  />
                  <p className="text-[11px] font-mono text-gray-400 dark:text-[#8892b0] mb-1 uppercase tracking-wide">
                    {card.label}
                  </p>
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.href.startsWith('http') ? '_blank' : undefined}
                      rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-gray-700 dark:text-[#ccd6f6] hover:text-blue-600 dark:hover:text-mint transition-colors truncate block"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-700 dark:text-[#ccd6f6]">{card.value}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#8892b0] mb-1.5">
                    Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={update('name')}
                    className={inputClass}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#8892b0] mb-1.5">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    className={inputClass}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-[#8892b0] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={update('subject')}
                  className={inputClass}
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-[#8892b0] mb-1.5">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  className={`${inputClass} resize-none`}
                  placeholder="Write your message here…"
                />
              </div>

              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  sent
                    ? 'bg-emerald-500 text-white cursor-default'
                    : 'bg-blue-600 dark:bg-mint text-white dark:text-navy-900 hover:bg-blue-700 dark:hover:bg-mint-dim shadow-md shadow-blue-600/20 dark:shadow-mint/10'
                }`}
              >
                {sent ? (
                  <>
                    <CheckCircle size={16} />
                    Email Client Opened!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-[11px] text-gray-400 dark:text-[#8892b0] text-center">
                Clicking "Send" will open your default email client.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
