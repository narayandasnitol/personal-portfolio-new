import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo, techStack } from '../data/portfolioData'

// Career start: first QA job — October 2021
const CAREER_START = new Date(2021, 9, 1) // month is 0-indexed
const yearsExp = Math.floor((Date.now() - CAREER_START.getTime()) / (1000 * 60 * 60 * 24 * 365.25))

const roles = [
  'Full Stack QA Engineer',
  'Test Automation Specialist',
  'Playwright Framework Builder',
  'Quality Engineering Expert',
]

const socials = [
  { icon: Github, href: personalInfo.github, label: 'GitHub' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

function CodeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
      className="relative"
    >
      {/* Floating badge — top right */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-5 -right-6 z-10 bg-white dark:bg-navy-700 rounded-xl shadow-xl border border-gray-200 dark:border-navy-500 px-3.5 py-2.5 flex items-center gap-2"
      >
        <span className="text-lg">⭐</span>
        <div>
          <p className="text-[11px] font-mono font-bold text-gray-800 dark:text-[#ccd6f6] whitespace-nowrap">{yearsExp}+ Years</p>
          <p className="text-[9px] text-gray-400 dark:text-[#8892b0]">Experience</p>
        </div>
      </motion.div>

      {/* Floating badge — bottom left */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute -bottom-5 -left-6 z-10 bg-white dark:bg-navy-700 rounded-xl shadow-xl border border-gray-200 dark:border-navy-500 px-3.5 py-2.5 flex items-center gap-2"
      >
        <span className="text-lg">🎭</span>
        <div>
          <p className="text-[11px] font-mono font-bold text-gray-800 dark:text-[#ccd6f6] whitespace-nowrap">Playwright</p>
          <p className="text-[9px] text-gray-400 dark:text-[#8892b0]">Expert</p>
        </div>
      </motion.div>

      {/* VS Code-style card */}
      <div className="bg-[#1e2030] rounded-2xl border border-slate-700/50 shadow-2xl shadow-black/50 overflow-hidden w-[340px]">
        {/* Title bar */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-[#15161e] border-b border-slate-700/50">
          <div className="w-3 h-3 rounded-full bg-red-500/90" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
          <div className="w-3 h-3 rounded-full bg-green-500/90" />
          <span className="ml-3 text-slate-500 text-xs font-mono">engineer.ts</span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400 font-mono">saved</span>
          </div>
        </div>

        {/* Code content */}
        <div className="p-5 font-mono text-[12.5px] leading-[1.8] select-none">
          <p>
            <span className="text-purple-400">const </span>
            <span className="text-blue-300">engineer</span>
            <span className="text-slate-300"> = {'{'}</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">name</span>
            <span className="text-slate-500">: </span>
            <span className="text-green-400">"Narayan Das Nitol"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">role</span>
            <span className="text-slate-500">: </span>
            <span className="text-green-400">"QA Engineer III"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">experience</span>
            <span className="text-slate-500">: </span>
            <span className="text-orange-400">"{yearsExp}+ years"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">available</span>
            <span className="text-slate-500">: </span>
            <span className="text-blue-400">true</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">location</span>
            <span className="text-slate-500">: </span>
            <span className="text-green-400">"Sylhet, BD 🇧🇩"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-sky-300">passion</span>
            <span className="text-slate-500">: [</span>
          </p>
          <p className="pl-10">
            <span className="text-green-400">"Test Automation"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-10">
            <span className="text-green-400">"Quality Engineering"</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-5">
            <span className="text-slate-500">],</span>
          </p>
          <p>
            <span className="text-slate-300">{'}'}</span>
          </p>
          <p className="mt-1 text-slate-600 text-[11px]">
            {'// '}Always open to new opportunities
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const current = roles[roleIdx]
    const delay = deleting ? 35 : 85

    const timer = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1))
        } else {
          setPaused(true)
          setTimeout(() => { setPaused(false); setDeleting(true) }, 2400)
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed((d) => d.slice(0, -1))
        } else {
          setDeleting(false)
          setRoleIdx((i) => (i + 1) % roles.length)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [displayed, deleting, roleIdx, paused])

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  })

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white dark:bg-navy-900"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid text-gray-900/[0.035] dark:text-white/[0.035] pointer-events-none" />

      {/* Gradient blobs */}
      <div className="absolute -top-48 -left-64 w-[800px] h-[800px] rounded-full bg-blue-400/[0.06] dark:bg-mint/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-64 w-[700px] h-[700px] rounded-full bg-purple-400/[0.06] dark:bg-blue-400/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-48 left-1/3 w-[600px] h-[600px] rounded-full bg-cyan-400/[0.06] dark:bg-mint/[0.03] blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6 w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-14 lg:gap-10">

          {/* ── Left column ── */}
          <div className="flex-1 min-w-0">

            {/* Available badge */}
            {personalInfo.availability && (
              <motion.div
                {...fadeUp(0.1)}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-600/40 mb-7"
              >
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="text-xs font-mono font-semibold text-green-700 dark:text-green-400">
                  Available for new opportunities
                </span>
              </motion.div>
            )}

            {/* Greeting */}
            <motion.p
              {...fadeUp(0.2)}
              className="font-mono text-blue-600 dark:text-mint text-sm sm:text-base mb-4"
            >
              Hi there, my name is
            </motion.p>

            {/* Name */}
            <motion.h1
              {...fadeUp(0.3)}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 dark:text-[#ccd6f6] leading-tight mb-3"
            >
              {personalInfo.name}
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              {...fadeUp(0.4)}
              className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-400 dark:text-[#8892b0] mb-7 flex items-center h-10 sm:h-12"
            >
              <span className="text-blue-500/50 dark:text-mint/40 font-mono mr-2 text-base">~$</span>
              <span>{displayed}</span>
              <span className="ml-0.5 inline-block w-0.5 h-6 sm:h-8 bg-blue-600 dark:bg-mint animate-blink" />
            </motion.div>

            {/* Summary */}
            <motion.p
              {...fadeUp(0.5)}
              className="max-w-[520px] text-[15px] sm:text-[16px] text-gray-500 dark:text-[#8892b0] leading-relaxed mb-9"
            >
              Software QA Engineer with{' '}
              <span className="text-gray-800 dark:text-[#ccd6f6] font-semibold">{yearsExp}+ years</span>{' '}
              of hands-on experience in{' '}
              <span className="text-blue-600 dark:text-mint font-semibold">manual and automation testing</span>{' '}
              across healthcare and enterprise applications. Specialized in designing scalable frameworks using{' '}
              <span className="text-blue-600 dark:text-mint font-semibold">Playwright</span>,{' '}
              <span className="text-blue-600 dark:text-mint font-semibold">Selenium</span>, and{' '}
              <span className="text-blue-600 dark:text-mint font-semibold">Cypress</span>{' '}
              with strong expertise in UI, API automation, CI/CD integration, Slack reporting, and{' '}
              <span className="text-gray-800 dark:text-[#ccd6f6] font-semibold">automatic Jira defect creation</span>.
              Skilled in test planning, defect analysis, and Agile delivery — committed to engineering excellence.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.6)} className="flex flex-wrap gap-4 mb-10">
              <a
                href="#contact"
                className="px-7 py-3 bg-blue-600 dark:bg-transparent text-white dark:text-mint font-mono text-sm font-semibold border-2 border-blue-600 dark:border-mint rounded-lg hover:bg-blue-700 dark:hover:bg-mint/10 transition-all duration-200 shadow-lg shadow-blue-600/20 dark:shadow-none"
              >
                Get In Touch →
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 bg-transparent text-gray-700 dark:text-[#ccd6f6] font-mono text-sm font-semibold border-2 border-gray-300 dark:border-navy-500 rounded-lg hover:border-blue-600 dark:hover:border-mint hover:text-blue-600 dark:hover:text-mint transition-all duration-200"
              >
                Download CV
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.7)} className="flex items-center gap-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex items-center gap-2 text-gray-400 dark:text-[#8892b0] hover:text-blue-600 dark:hover:text-mint hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon size={20} strokeWidth={1.75} />
                  <span className="hidden sm:inline text-xs font-mono">{label}</span>
                </a>
              ))}
              <div className="hidden sm:block h-px w-14 bg-gray-300 dark:bg-navy-500" />
            </motion.div>
          </div>

          {/* ── Right column — code card (desktop only) ── */}
          <div className="hidden lg:flex items-center justify-center flex-shrink-0 pt-8 pr-8">
            <CodeCard />
          </div>

        </div>
      </div>

      {/* Scroll indicator — sits above the marquee in the flex flow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="flex flex-col items-center gap-1.5 pb-4"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase text-gray-400 dark:text-[#8892b0]">
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} className="text-blue-600 dark:text-mint" />
        </motion.div>
      </motion.div>

      {/* Tech strip marquee */}
      <div className="relative w-full overflow-hidden border-t border-gray-200 dark:border-navy-700 bg-gray-50/80 dark:bg-navy-800/40 py-3">
        <div className="marquee-track">
          {[...techStack, ...techStack].map((tech, i) => (
            <span
              key={i}
              className="flex items-center gap-2 text-[11px] font-mono text-gray-400 dark:text-[#8892b0] px-5 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-mint inline-block flex-shrink-0" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

