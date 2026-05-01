import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const categories = ['All', 'Playwright', 'Selenium', 'Cypress', 'Mobile', 'API']

const categoryColors = {
  Playwright: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  Selenium:   'bg-blue-500/20 text-blue-300 border-blue-500/30',
  Cypress:    'bg-green-500/20 text-green-300 border-green-500/30',
  Mobile:     'bg-orange-500/20 text-orange-300 border-orange-500/30',
  API:        'bg-pink-500/20 text-pink-300 border-pink-500/30',
}

const langColors = {
  TypeScript:  'bg-blue-600/20 text-blue-400',
  JavaScript:  'bg-yellow-500/20 text-yellow-400',
  Java:        'bg-red-600/20 text-red-400',
}

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50/50 dark:bg-navy-800/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader number="04" title="GitHub Projects" />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
                active === cat
                  ? 'bg-mint text-navy-900 border-mint font-bold'
                  : 'bg-transparent text-gray-500 dark:text-gray-400 border-gray-300 dark:border-gray-600 hover:border-mint/60 hover:text-mint'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group relative bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 rounded-2xl p-6 flex flex-col gap-4 hover:border-mint/50 hover:shadow-lg hover:shadow-mint/5 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{project.icon}</span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                        categoryColors[project.category] ?? 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-mint transition-colors"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                {/* Name */}
                <h3 className="text-base font-semibold text-gray-900 dark:text-white leading-snug group-hover:text-mint transition-colors">
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-md bg-gray-100 dark:bg-navy-700 text-gray-600 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-navy-700">
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-md ${
                      langColors[project.language] ?? 'bg-gray-200/20 text-gray-400'
                    }`}
                  >
                    {project.language}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-mint dark:text-gray-400 dark:hover:text-mint transition-colors"
                  >
                    <Github size={13} />
                    View on GitHub
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/narayandasnitol"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-mint/50 text-mint hover:bg-mint/10 transition-all duration-200 text-sm font-medium"
          >
            <Github size={16} />
            View All Repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
