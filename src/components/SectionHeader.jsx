import { motion } from 'framer-motion'

export default function SectionHeader({ number, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-14"
    >
      <span className="font-mono text-blue-600 dark:text-mint text-base font-semibold">
        {number}.
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-[#ccd6f6]">
        {title}
      </h2>
      <div className="flex-1 h-px bg-gray-200 dark:bg-navy-500 max-w-xs" />
    </motion.div>
  )
}
