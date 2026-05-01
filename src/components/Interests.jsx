import { motion } from 'framer-motion'
import { interests } from '../data/portfolioData'
import SectionHeader from './SectionHeader'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
}

export default function Interests() {
  return (
    <section id="interests" className="py-20 lg:py-28 section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="06" title="Interests & Passions" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {interests.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`relative card-base p-6 overflow-hidden group ${item.border} transition-all duration-300 hover:shadow-lg dark:hover:shadow-none`}
            >
              {/* Gradient background overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`}
              />

              <div className="relative z-10">
                <span className="text-4xl mb-4 block">{item.icon}</span>
                <h3 className="text-base font-bold text-gray-900 dark:text-[#ccd6f6] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-[#8892b0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Placeholder card — add more interests */}
          <motion.div
            variants={cardVariants}
            className="card-base p-6 border-dashed flex flex-col items-center justify-center text-center gap-2 cursor-default"
          >
            <span className="text-3xl">✨</span>
            <p className="text-sm text-gray-400 dark:text-[#8892b0]">
              More interests coming soon…
            </p>
            <p className="text-xs font-mono text-gray-300 dark:text-navy-500">
              Update <code>portfolioData.js</code>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
