import { personalInfo } from '../data/portfolioData'
import { Github, Linkedin, Mail } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/narayandasnitol', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/narayandasnitol', label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="py-8 bg-gray-50 dark:bg-navy-950 border-t border-gray-200 dark:border-navy-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <a href="#home" className="font-mono text-lg font-bold flex-shrink-0">
          <span className="text-blue-600 dark:text-mint">{'<'}</span>
          <span className="text-gray-700 dark:text-[#8892b0]">NDN</span>
          <span className="text-blue-600 dark:text-mint">{'/>'}</span>
        </a>

        {/* Copy */}
        <p className="text-xs text-gray-400 dark:text-[#8892b0] flex items-center gap-1 text-center">
          Designed &amp; Built by Narayan Das Nitol · 2026
        </p>

        {/* Socials */}
        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="text-gray-400 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint hover:-translate-y-0.5 transition-all duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
