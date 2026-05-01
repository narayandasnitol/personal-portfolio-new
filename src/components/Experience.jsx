import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink, TrendingUp, CheckCircle2, XCircle, AlertTriangle, SkipForward, GitBranch, Zap, Bug } from 'lucide-react'
import { experience } from '../data/portfolioData'
import SectionHeader from './SectionHeader'
import AutomationDashboard from './AutomationDashboard'

const typeBadge = {
  Remote:   'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Hybrid:   'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  'On-site':'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
}

function CompanyAvatar({ logo, initials, color }) {
  const [failed, setFailed] = useState(false)
  if (logo && !failed) {
    return (
      <div className="w-12 h-12 rounded-xl border border-gray-100 dark:border-navy-600 bg-white flex-shrink-0 overflow-hidden shadow-sm flex items-center justify-center p-1">
        <img
          src={logo}
          alt={initials}
          className="w-full h-full object-contain"
          onError={() => setFailed(true)}
        />
      </div>
    )
  }
  return (
    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-sm`}>
      <span className="text-white font-black text-[10px] text-center leading-tight px-1">{initials}</span>
    </div>
  )
}

const SlackHeader = () => (
  <div className="bg-[#1a1d21] px-4 py-3 flex items-center justify-between gap-3 border-b border-white/5">
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-lg bg-[#4a154b] flex items-center justify-center flex-shrink-0">
        <span className="text-white text-sm font-bold">S</span>
      </div>
      <div>
        <p className="text-[12px] font-bold text-white leading-none">Automation Test Monitor</p>
        <p className="text-[10px] text-gray-400 leading-none mt-0.5">#qa-test-reports · Slack Bot</p>
      </div>
    </div>
    <span className="text-[10px] text-gray-500 font-mono flex-shrink-0">Live in Production</span>
  </div>
)

const MetaGrid = ({ items }) => (
  <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 mb-3 text-[11px]">
    {items.map(([label, value]) => (
      <div key={label} className="flex items-center gap-1.5">
        <span className="text-gray-400">{label}:</span>
        <span className="font-mono text-[#e8912d] bg-[#3d2a0e] px-1.5 py-0.5 rounded text-[10px]">{value}</span>
      </div>
    ))}
  </div>
)

function SlackShowcaseCard() {
  const [tab, setTab] = useState(null)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-6 rounded-xl overflow-hidden border border-gray-200 dark:border-navy-600 shadow-lg"
    >
      <SlackHeader />

      {/* Tab switcher */}
      <div className="bg-[#1a1d21] border-b border-white/5 px-4 flex gap-1 pt-2">
        {[
          { key: 'pass',      label: '✅ All Passed',    color: 'border-green-500 text-green-400' },
          { key: 'fail',      label: '❌ With Failures', color: 'border-red-500 text-red-400' },
          { key: 'dashboard', label: '📊 Analytics',     color: 'border-indigo-500 text-indigo-400' },
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setTab(tab === key ? null : key)}
            className={`text-[11px] font-semibold px-3 py-1.5 border-b-2 transition-all ${
              tab === key ? color : 'border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── PASS tab ── */}
      {tab === 'pass' && (
        <div className="bg-[#222529] px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-green-400 text-base">✅</span>
            <span className="text-white font-semibold text-[13px]">Automation Test Run Results</span>
            <span className="text-xs text-gray-400 font-mono bg-gray-700/60 px-2 py-0.5 rounded">100% Passed</span>
          </div>
          <MetaGrid items={[
            ['Environment', 'STAGE'],   ['Duration',    '4m 35s'],
            ['Branch',      'automation/stage'], ['Total Tests', '89'],
            ['Pipeline',    'playwright-ci'],    ['Workers',     '5'],
          ]} />
          <div className="flex items-center gap-1.5 mb-3 text-[11px] text-gray-400">
            <GitBranch size={11} className="text-gray-500" />
            <span>Latest Commit:</span>
            <span className="text-[#1d9bd1]">[fix] increase worker count for parallel runs</span>
            <span>— Narayan Das Nitol</span>
          </div>
          <div className="border-t border-white/5 pt-3 mb-3">
            <p className="text-white text-[12px] font-semibold mb-1.5">📊 Results: 89 / 89 Tests Passed</p>
            <div className="flex flex-wrap items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1 text-green-400"><CheckCircle2 size={12} /> Passed: 89</span>
              <span className="flex items-center gap-1 text-red-400"><XCircle size={12} /> Failed: 0</span>
              <span className="flex items-center gap-1 text-yellow-400"><AlertTriangle size={12} /> Flaky: 0</span>
              <span className="flex items-center gap-1 text-gray-400"><SkipForward size={12} /> Skipped: 0</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
            {['Playwright Report', 'Allure Report', 'Analytics Dashboard', 'Pipeline Run'].map((btn) => (
              <span key={btn} className="text-[10px] font-semibold px-3 py-1.5 rounded bg-[#1e6b52] text-white cursor-default select-none">{btn}</span>
            ))}
          </div>
        </div>
      )}

      {/* ── FAIL tab ── */}
      {tab === 'fail' && (
        <div className="bg-[#222529] px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-red-400 text-base">❌</span>
            <span className="text-white font-semibold text-[13px]">Automation Test Run Results</span>
            <span className="text-xs text-red-400 font-mono bg-red-900/30 px-2 py-0.5 rounded border border-red-500/30">2 Failed</span>
          </div>
          <MetaGrid items={[
            ['Environment', 'STAGE'],   ['Duration',    '5m 12s'],
            ['Branch',      'automation/stage'], ['Total Tests', '68'],
            ['Pipeline',    'playwright-ci'],    ['Workers',     '5'],
          ]} />
          <div className="border-t border-white/5 pt-3 mb-3">
            <p className="text-white text-[12px] font-semibold mb-1.5">📊 Results: 66 / 68 Tests Passed</p>
            <div className="flex flex-wrap items-center gap-4 text-[11px]">
              <span className="flex items-center gap-1 text-green-400"><CheckCircle2 size={12} /> Passed: 66</span>
              <span className="flex items-center gap-1 text-red-400"><XCircle size={12} /> Failed: 2</span>
              <span className="flex items-center gap-1 text-yellow-400"><AlertTriangle size={12} /> Flaky: 0</span>
              <span className="flex items-center gap-1 text-gray-400"><SkipForward size={12} /> Skipped: 0</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2 pb-3 border-t border-white/5">
            {[
              { label: 'Playwright Report', bg: 'bg-[#c0392b]' },
              { label: 'Allure Report',     bg: 'bg-[#c0392b]' },
              { label: 'Analytics Dashboard', bg: 'bg-[#1e6b52]' },
              { label: 'Pipeline Run',      bg: 'bg-[#1e6b52]' },
            ].map(({ label, bg }) => (
              <span key={label} className={`text-[10px] font-semibold px-3 py-1.5 rounded ${bg} text-white cursor-default select-none`}>{label}</span>
            ))}
          </div>

          {/* Failed tests */}
          <div className="border-t border-white/5 pt-3 mb-3">
            <p className="text-white text-[12px] font-semibold mb-2">❌ Failed Tests: 2</p>
            <div className="space-y-2.5">
              {[
                { id: 'TS-XXXX', title: 'Verify Communication Preference Phone Number on Creation Page', module: 'CommunicationPreference', priority: 'High' },
                { id: 'TS-YYYY', title: 'Update Trip Preferences Successfully – All Fields', module: 'TripPreference', priority: 'High' },
              ].map((t) => (
                <div key={t.id} className="text-[11px]">
                  <p className="text-white">• <span className="font-semibold">{t.id}:</span> {t.title}</p>
                  <p className="text-gray-400 pl-3 mt-0.5 italic">
                    Module: <span className="not-italic text-gray-300">{t.module}</span>
                    {' '}• Priority: <span className="not-italic text-gray-300">{t.priority}</span>
                    {' '}• Author: <span className="not-italic text-gray-300">Nitol</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Reported bugs */}
          <div className="border-t border-white/5 pt-3 mb-3">
            <p className="text-white text-[12px] font-semibold mb-2">🐛 Reported Bugs: 1 <span className="text-[10px] text-gray-400 font-normal">(auto-created in Jira)</span></p>
            <div className="text-[11px]">
              <p className="text-gray-300">
                • <span className="text-[#1d9bd1] font-mono">QA-XXXX</span>
                <span className="text-gray-400"> — Status: </span><span className="text-white font-semibold">To Do</span>
                <span className="text-gray-400"> · Action: </span><span className="text-green-400 font-semibold">created</span>
                <span className="text-gray-400"> · Testcase: </span><span className="text-white">TS-YYYY</span>
                <span className="text-gray-400"> · Author: </span><span className="text-white">Nitol</span>
              </p>
            </div>
          </div>

          {/* Duplicate bugs */}
          <div className="border-t border-white/5 pt-3">
            <p className="text-white text-[12px] font-semibold mb-2">🔄 Duplicate Bugs: 1 <span className="text-[10px] text-gray-400 font-normal">(already exists, skipped)</span></p>
            <div className="text-[11px]">
              <p className="text-gray-300">
                • <span className="text-[#1d9bd1] font-mono">QA-XXXX</span>
                <span className="text-gray-400"> — Status: </span><span className="text-white font-semibold">To Do</span>
                <span className="text-gray-400"> · Action: </span><span className="text-yellow-400 font-semibold">skipped</span>
                <span className="text-gray-400"> · Testcase: </span><span className="text-white">TS-XXXX</span>
                <span className="text-gray-400"> · Author: </span><span className="text-white">Nitol</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── DASHBOARD tab ── */}
      {tab === 'dashboard' && (
        <div className="bg-[#f5f7ff] dark:bg-navy-800">
          <AutomationDashboard embedded />
        </div>
      )}

      {/* Feature chips */}
      <div className="bg-gray-50 dark:bg-navy-700/50 border-t border-gray-200 dark:border-navy-600 px-4 py-3">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2 font-semibold">What I built</p>
        <div className="flex flex-wrap gap-2">
          {[
            { icon: <Zap size={10} />,         label: 'Framework from Scratch',     color: 'text-violet-400 bg-violet-400/10 border-violet-400/20' },
            { icon: <GitBranch size={10} />,    label: 'CI/CD Pipeline (Bitbucket)', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
            { icon: <CheckCircle2 size={10} />, label: 'Slack Auto-Reporting',       color: 'text-green-400 bg-green-400/10 border-green-400/20' },
            { icon: <Bug size={10} />,          label: 'Auto Jira Bug Creation',     color: 'text-red-400 bg-red-400/10 border-red-400/20' },
          ].map(({ icon, label, color }) => (
            <span key={label} className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-full border ${color}`}>
              {icon}{label}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}


export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-white dark:bg-navy-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader number="02" title="Work Experience" />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-600 dark:from-mint via-gray-200 dark:via-navy-500 to-transparent" />

          <div className="space-y-10">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-12 sm:pl-14"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-2 sm:left-3 top-5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    job.current
                      ? 'border-blue-600 dark:border-mint bg-blue-600 dark:bg-mint'
                      : 'border-gray-300 dark:border-navy-500 bg-white dark:bg-navy-900'
                  }`}
                >
                  {job.current && (
                    <div className="w-2 h-2 rounded-full bg-white dark:bg-navy-900 animate-pulse" />
                  )}
                </div>

                {/* Card */}
                <div className="card-base p-6 hover:border-blue-600/40 dark:hover:border-mint/40 hover:shadow-xl dark:hover:shadow-mint/5 transition-all duration-300 group overflow-hidden relative">
                  {/* Left accent bar on hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-cyan-400 dark:from-mint dark:to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <CompanyAvatar logo={job.logo} initials={job.initials} color={job.logoColor} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-[#ccd6f6]">{job.role}</h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${typeBadge[job.type]}`}>
                            {job.type}
                          </span>
                          {job.current && (
                            <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-600/10 dark:bg-mint/10 text-blue-600 dark:text-mint border border-blue-600/20 dark:border-mint/20 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-mint animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        {job.companyUrl ? (
                          <a
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-mint font-semibold text-sm hover:underline inline-flex items-center gap-1"
                          >
                            {job.company}
                            <ExternalLink size={11} />
                          </a>
                        ) : (
                          <span className="text-blue-600 dark:text-mint font-semibold text-sm">{job.company}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-gray-400 dark:text-[#8892b0] mb-5">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={11} />{job.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={11} />{job.location}
                    </span>
                  </div>

                  {/* Impact highlight */}
                  {job.highlight && (
                    <div className="flex items-center gap-3 mb-5 p-3.5 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50/50 dark:from-blue-500/10 dark:to-cyan-500/5 border border-blue-200/60 dark:border-blue-500/20">
                      <span className="text-2xl flex-shrink-0">{job.highlight.icon}</span>
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-2xl font-black text-blue-600 dark:text-mint font-mono leading-none">
                          {job.highlight.value}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-[#8892b0]">
                          {job.highlight.label}
                        </span>
                      </div>
                      <TrendingUp size={16} className="text-blue-600 dark:text-mint ml-auto flex-shrink-0" />
                    </div>
                  )}

                  {/* Bullets */}
                  <ul className="space-y-2 mb-5">
                    {job.description.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-[#8892b0] leading-relaxed"
                      >
                        <span className="text-blue-600 dark:text-mint mt-px flex-shrink-0 text-base leading-none">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs font-mono bg-blue-50 dark:bg-navy-600 text-blue-700 dark:text-mint/80 rounded-md border border-blue-200 dark:border-navy-500 hover:border-blue-400 dark:hover:border-mint/40 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Slack showcase — current job only */}
                  {job.current && <SlackShowcaseCard />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

