import { motion } from 'framer-motion'
import { ShieldCheck, ExternalLink } from 'lucide-react'
import { certifications, currentlyLearning } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

// All colour variants must be explicit for Tailwind JIT
const colorMap = {
  blue: {
    abbr:   'bg-blue-600 text-white',
    border: 'border-blue-200 dark:border-blue-500/30 hover:border-blue-500 dark:hover:border-blue-400',
    issuer: 'text-blue-600 dark:text-blue-400',
    glow:   'group-hover:shadow-blue-500/10',
  },
  green: {
    abbr:   'bg-emerald-600 text-white',
    border: 'border-green-200 dark:border-green-500/30 hover:border-green-500 dark:hover:border-green-400',
    issuer: 'text-emerald-600 dark:text-emerald-400',
    glow:   'group-hover:shadow-emerald-500/10',
  },
  violet: {
    abbr:   'bg-violet-600 text-white',
    border: 'border-violet-200 dark:border-violet-500/30 hover:border-violet-500 dark:hover:border-violet-400',
    issuer: 'text-violet-600 dark:text-violet-400',
    glow:   'group-hover:shadow-violet-500/10',
  },
  orange: {
    abbr:   'bg-orange-500 text-white',
    border: 'border-orange-200 dark:border-orange-500/30 hover:border-orange-500 dark:hover:border-orange-400',
    issuer: 'text-orange-600 dark:text-orange-400',
    glow:   'group-hover:shadow-orange-500/10',
  },
}

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 lg:py-28 bg-white dark:bg-navy-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="05" title="Certifications" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {certifications.map((cert, index) => {
            const c = colorMap[cert.color]
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`card-base p-6 group hover:shadow-xl dark:hover:shadow-none transition-all duration-300 flex flex-col ${c.border} ${c.glow}`}
              >
                {/* Abbr badge */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-sm font-mono font-black mb-4 shadow-md ${c.abbr}`}>
                  {cert.abbr}
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-gray-900 dark:text-[#ccd6f6] leading-snug mb-1.5 flex-1">
                  {cert.name}
                </h3>

                {/* Issuer */}
                <p className={`text-xs font-mono font-semibold mb-2 ${c.issuer}`}>
                  {cert.issuer}
                </p>

                {/* Description */}
                <p className="text-xs text-gray-500 dark:text-[#8892b0] leading-relaxed mb-4">
                  {cert.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-navy-600">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-gray-400 dark:text-[#8892b0]" />
                    <span className="text-[11px] font-mono text-gray-400 dark:text-[#8892b0]">
                      {cert.year}
                    </span>
                  </div>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono flex items-center gap-1 text-blue-600 dark:text-mint hover:underline"
                    >
                      Verify <ExternalLink size={10} />
                    </a>
                  ) : (
                    <span className="text-[11px] font-mono text-gray-300 dark:text-navy-500">
                      —
                    </span>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Note to update */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20"
        >
          <span className="text-xl">📝</span>
          <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
            <span className="font-semibold">To update certifications:</span> Edit the{' '}
            <code className="bg-amber-100 dark:bg-amber-500/10 px-1.5 py-0.5 rounded font-mono">
              certifications
            </code>{' '}
            array in{' '}
            <code className="bg-amber-100 dark:bg-amber-500/10 px-1.5 py-0.5 rounded font-mono">
              src/data/portfolioData.js
            </code>{' '}
            with your actual credentials and set{' '}
            <code className="font-mono">verifyUrl</code> to your credential link.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
