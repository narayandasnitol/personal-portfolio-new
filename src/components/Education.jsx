import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Award } from 'lucide-react'
import { education } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

function EduAvatar({ logo, initials, color }) {
  const [failed, setFailed] = useState(false)
  if (logo && !failed) {
    return (
      <div className="w-14 h-14 rounded-full border-2 border-gray-200 dark:border-navy-500 bg-white flex-shrink-0 overflow-hidden shadow-md">
        <img
          src={logo}
          alt={initials}
          className="w-full h-full object-contain p-1"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }
  return (
    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-md border-2 border-white/20`}>
      <span className="text-white font-black text-[10px] text-center leading-tight px-0.5">{initials}</span>
    </div>
  )
}

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-28 section-alt">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="05" title="Education" />

        <div className="space-y-5">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-base p-6 sm:p-8 hover:border-blue-600/40 dark:hover:border-mint/40 hover:shadow-lg dark:hover:shadow-mint/5 transition-all duration-300 group overflow-hidden relative"
            >
              {/* Top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-cyan-400 dark:from-mint dark:to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                {/* Left */}
                <div className="flex gap-4 items-start flex-1">
                  <EduAvatar logo={edu.logo} initials={edu.initials} color={edu.color} />
                  <div>
                    <span className="inline-block px-2 py-0.5 text-xs font-mono bg-blue-50 dark:bg-mint/10 text-blue-600 dark:text-mint border border-blue-200 dark:border-mint/20 rounded mb-2">
                      {edu.type}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-[#ccd6f6] mb-1 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-600 dark:text-mint font-semibold text-sm mb-3">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs text-gray-400 dark:text-[#8892b0]">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={11} />{edu.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={11} />{edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Result */}
                <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                  <div className="flex items-center gap-1.5 bg-blue-50 dark:bg-mint/10 px-3 py-2 rounded-lg border border-blue-200 dark:border-mint/20">
                    <Award size={14} className="text-blue-600 dark:text-mint flex-shrink-0" />
                    <span className="text-sm font-mono font-bold text-gray-800 dark:text-[#ccd6f6] whitespace-nowrap">
                      {edu.result}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}


