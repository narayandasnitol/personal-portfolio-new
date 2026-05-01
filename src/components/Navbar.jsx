import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const observers = {}

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-45% 0px -45% 0px' }
      )
      obs.observe(el)
      observers[id] = obs
    })

    return () => Object.values(observers).forEach((o) => o.disconnect())
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMobileOpen(false) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-navy-900/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-mono text-xl font-bold flex-shrink-0">
          <span className="text-blue-600 dark:text-mint">{'<'}</span>
          <span className="text-gray-900 dark:text-[#ccd6f6]">NDN</span>
          <span className="text-blue-600 dark:text-mint">{'/>'}</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-mono text-sm transition-colors duration-200 ${
                activeSection === link.href.slice(1)
                  ? 'text-blue-600 dark:text-mint'
                  : 'text-gray-500 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint'
              }`}
            >
              <span className="text-blue-400 dark:text-mint/60 text-xs">0{i + 1}.</span>{' '}
              {link.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-lg text-gray-500 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint hover:bg-gray-100 dark:hover:bg-navy-700 transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Resume button — desktop only */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-4 py-1.5 text-sm font-mono border border-blue-600 dark:border-mint text-blue-600 dark:text-mint rounded hover:bg-blue-50 dark:hover:bg-mint/10 transition-colors"
          >
            Resume
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-gray-500 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-navy-800/95 backdrop-blur-md border-t border-gray-100 dark:border-navy-700"
          >
            <div className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-mono text-sm py-1.5 transition-colors ${
                    activeSection === link.href.slice(1)
                      ? 'text-blue-600 dark:text-mint'
                      : 'text-gray-600 dark:text-[#8892b0]'
                  }`}
                >
                  <span className="text-blue-400 dark:text-mint/60 text-xs mr-1">0{i + 1}.</span>
                  {link.label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-4 py-2 text-sm font-mono border border-blue-600 dark:border-mint text-blue-600 dark:text-mint rounded text-center hover:bg-blue-50 dark:hover:bg-mint/10 transition-colors"
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
