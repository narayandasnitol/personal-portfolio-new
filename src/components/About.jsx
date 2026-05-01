import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'
import { personalInfo, stats, whatIBring } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const contactDetails = [
  { icon: Mail, value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\D/g, '')}` },
  { icon: MapPin, value: 'Sylhet, Bangladesh', href: null },
]

// Accent colour map — all classes must be explicit for Tailwind JIT
const accentMap = {
  blue:   { icon: 'bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400', tag: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/20', top: 'from-blue-500 to-cyan-400', border: 'hover:border-blue-400/60 dark:hover:border-blue-500/50' },
  cyan:   { icon: 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400',   tag: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/20',   top: 'from-cyan-500 to-teal-400',   border: 'hover:border-cyan-400/60 dark:hover:border-cyan-500/50' },
  violet: { icon: 'bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400', tag: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/20', top: 'from-violet-500 to-purple-400', border: 'hover:border-violet-400/60 dark:hover:border-violet-500/50' },
  green:  { icon: 'bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400',  tag: 'bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/20',  top: 'from-green-500 to-emerald-400',  border: 'hover:border-green-400/60 dark:hover:border-green-500/50' },
  orange: { icon: 'bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400', tag: 'bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-500/20', top: 'from-orange-500 to-amber-400', border: 'hover:border-orange-400/60 dark:hover:border-orange-500/50' },
  pink:   { icon: 'bg-pink-100 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400',   tag: 'bg-pink-50 dark:bg-pink-500/10 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-500/20',   top: 'from-pink-500 to-rose-400',   border: 'hover:border-pink-400/60 dark:hover:border-pink-500/50' },
}

function Avatar() {
  const [error, setError] = useState(false)
  return error ? (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-900 dark:from-navy-600 dark:to-mint/20">
      <span className="text-5xl font-black text-white dark:text-mint font-mono tracking-tight">NDN</span>
    </div>
  ) : (
    <img
      src="/avatar.jpg"
      alt="Narayan Das Nitol"
      className="w-full h-full object-cover"
      onError={() => setError(true)}
    />
  )
}

const listVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const itemVariants = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }
const cardVariants = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.45 } } }

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="01" title="About Me" />

        {/* ── Bio row ── */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start mb-16">

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-2xl overflow-hidden ring-2 ring-blue-600/30 dark:ring-mint/30 shadow-2xl">
                <Avatar />
              </div>
              <div className="absolute -bottom-3 -right-3 w-60 h-60 sm:w-72 sm:h-72 rounded-2xl border-2 border-blue-600/20 dark:border-mint/20 -z-10" />
              {/* Status badge */}
              <div className="absolute -top-3 -right-3 bg-white dark:bg-navy-700 rounded-full px-3 py-1.5 shadow-lg border border-gray-200 dark:border-navy-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-mono text-gray-700 dark:text-[#ccd6f6] font-semibold">Open to Work</span>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <div className="lg:col-span-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-gray-600 dark:text-[#8892b0] leading-relaxed mb-6 text-[15px]"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Contact details */}
            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-1 gap-2.5 mb-8"
            >
              {contactDetails.map(({ icon: Icon, value, href }) => (
                <motion.div key={value} variants={itemVariants} className="flex items-center gap-2.5">
                  <Icon size={14} className="text-blue-600 dark:text-mint flex-shrink-0" />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-gray-600 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-gray-600 dark:text-[#8892b0]">{value}</span>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Stats grid */}
            <motion.div
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="card-base p-4 text-center hover:border-blue-600/40 dark:hover:border-mint/40 hover:shadow-md transition-all"
                >
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-mint font-mono mb-1">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-gray-500 dark:text-[#8892b0] leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── What I Bring ── */}
        <div className="border-t border-gray-200 dark:border-navy-600 pt-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-[#ccd6f6] mb-2">What I Bring</h3>
            <p className="text-sm text-gray-500 dark:text-[#8892b0]">
              Core competencies I deliver in every project and team I join.
            </p>
          </motion.div>

          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {whatIBring.map((item) => {
              const a = accentMap[item.accent]
              return (
                <motion.div
                  key={item.id}
                  variants={cardVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`card-base p-5 group transition-all duration-300 hover:shadow-lg dark:hover:shadow-none overflow-hidden relative ${a.border}`}
                >
                  {/* Gradient top border */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${a.top} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Icon */}
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4 ${a.icon} transition-transform duration-200 group-hover:scale-110`}>
                    {item.icon}
                  </div>

                  <h4 className="font-bold text-gray-900 dark:text-[#ccd6f6] text-[15px] mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-[#8892b0] leading-relaxed mb-4">{item.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded border ${a.tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

      </div>
    </section>
  )
}

