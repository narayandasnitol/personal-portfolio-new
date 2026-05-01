import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { skills, currentlyLearning } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const categoryIcons = {
  Automation:      '⚡',
  Testing:         '🧪',
  Tools:           '🛠️',
  'DevOps & Agile':'🚀',
}

const proficiencyLabel = (level) =>
  level >= 90 ? 'Expert' : level >= 80 ? 'Advanced' : level >= 70 ? 'Proficient' : 'Familiar'

const proficiencyColor = (level) =>
  level >= 90
    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20'
    : level >= 80
    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20'
    : 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20'

function SkillIcon({ skill }) {
  const [imgError, setImgError] = useState(false)
  if (skill.logo && !imgError) {
    return (
      <img
        src={skill.logo}
        alt={skill.name}
        className="w-7 h-7 object-contain flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
        onError={() => setImgError(true)}
      />
    )
  }
  return (
    <span className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
      {skill.icon}
    </span>
  )
}

export default function Skills() {
  const [active, setActive] = useState(skills.categories[0])

  return (
    <section id="skills" className="py-20 lg:py-28 section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="03" title="Professional Skills" />

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {skills.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'bg-blue-600 dark:bg-mint text-white dark:text-navy-900 shadow-md shadow-blue-600/25 dark:shadow-mint/10'
                  : 'bg-white dark:bg-navy-700 text-gray-600 dark:text-[#8892b0] border border-gray-200 dark:border-navy-500 hover:border-blue-500 dark:hover:border-mint hover:text-blue-600 dark:hover:text-mint'
              }`}
            >
              <span>{categoryIcons[cat]}</span>
              {cat}
              <span className={`text-xs px-1.5 py-0.5 rounded-md font-bold ${active === cat ? 'bg-white/20 text-white dark:text-navy-900' : 'bg-gray-100 dark:bg-navy-600 text-gray-500 dark:text-[#8892b0]'}`}>
                {skills.items[cat].length}
              </span>
            </button>
          ))}
        </div>

        {/* Skill cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {skills.items[active].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="card-base p-5 group hover:border-blue-500/50 dark:hover:border-mint/40 hover:shadow-lg dark:hover:shadow-none transition-all duration-300"
              >
                {/* Icon + name row */}
                <div className="flex items-center gap-3 mb-3">
                  <SkillIcon skill={skill} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-800 dark:text-[#ccd6f6] truncate">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono font-bold text-blue-600 dark:text-mint flex-shrink-0">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="h-1.5 bg-gray-100 dark:bg-navy-600 rounded-full overflow-hidden mb-2.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.05 + 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 dark:from-mint dark:to-blue-400"
                  />
                </div>

                {/* Proficiency badge */}
                <span className={`inline-flex px-2 py-0.5 text-[10px] font-mono font-semibold rounded border ${proficiencyColor(skill.level)}`}>
                  {proficiencyLabel(skill.level)}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* All tech tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 pt-10 border-t border-gray-200 dark:border-navy-600"
        >
          <p className="text-xs font-mono text-gray-400 dark:text-[#8892b0] mb-4 uppercase tracking-widest">
            Full Tech Stack
          </p>
          <div className="flex flex-wrap gap-2">
            {Object.values(skills.items)
              .flat()
              .map((s) => s.name)
              .filter((v, i, a) => a.indexOf(v) === i)
              .map((name) => (
                <span
                  key={name}
                  className="px-3 py-1 text-xs font-mono bg-white dark:bg-navy-700 text-gray-600 dark:text-[#8892b0] border border-gray-200 dark:border-navy-500 rounded-full hover:border-blue-500 dark:hover:border-mint hover:text-blue-600 dark:hover:text-mint transition-colors cursor-default"
                >
                  {name}
                </span>
              ))}
          </div>
        </motion.div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 pt-8 border-t border-gray-200 dark:border-navy-600"
        >
          <p className="text-xs font-mono text-gray-400 dark:text-[#8892b0] mb-4 uppercase tracking-widest">
            Currently Learning
          </p>
          <div className="flex flex-wrap gap-3">
            {currentlyLearning.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 border border-blue-200 dark:border-blue-500/20 text-sm font-medium text-blue-700 dark:text-blue-300"
              >
                <span>{item.icon}</span>
                <span className="font-mono text-xs">{item.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-mint animate-pulse" />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}


