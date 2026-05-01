import { motion } from 'framer-motion'

// ── SVG sparkline ────────────────────────────────────────────
function SparkLine({ data, color, fillColor, height = 65 }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const W = 300, H = height, pad = 4
  const pts = data.map((v, i) => [
    pad + (i / (data.length - 1)) * (W - pad * 2),
    H - pad - ((v - min) / range) * (H - pad * 2),
  ])
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${H} L${pts[0][0].toFixed(1)},${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      {fillColor && <path d={area} fill={fillColor} fillOpacity="0.18" />}
      <path d={line} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── Data ─────────────────────────────────────────────────────
const passRateData = [100,100,93,93,100,95,98,100,100,98,100,100,100,98,93,100,100,98,100,100,100,100,98,100,100,100,100,100,100,100]
const failedData   = [0,0,6,6,0,3,1,0,0,1,0,0,0,1,6,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0]
const flakyData    = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
const execData     = [4.5,5.2,4.8,5.0,4.3,4.2,4.7,4.1,3.8,4.3,4.5,4.6,4.2,4.3,5.8,4.2,4.8,5.0,4.3,4.5,4.2,4.1,4.3,4.5,4.6,4.8,4.3,4.2,4.6,4.8]

const runs = [
  { date: 'Apr 30, 08:30 PM', ok: true,  p: 89, f: 0, rate: 100, build: '650', bugs: 'No bugs', dur: '4m 35s' },
  { date: 'Apr 30, 08:15 PM', ok: true,  p: 89, f: 0, rate: 100, build: '649', bugs: 'No bugs', dur: '5m 15s' },
  { date: 'Apr 30, 06:34 PM', ok: false, p: 83, f: 6, rate: 93,  build: '647', bugs: '2 bugs',  dur: '5m 27s' },
  { date: 'Apr 20, 03:57 PM', ok: false, p: 83, f: 6, rate: 93,  build: '646', bugs: '1 bug',   dur: '5m 38s' },
  { date: 'Apr 17, 06:14 PM', ok: true,  p: 89, f: 0, rate: 100, build: '645', bugs: 'No bugs', dur: '4m 22s' },
]

const bugs = [
  { id: 'QA-3040', summary: '[Automation BUG] Record Creation Fails Due to Auth Error',          created: '20 Feb 2026', assignee: 'QA Team' },
  { id: 'QA-3039', summary: '[Automation BUG] Unable to Create Record Due to Request Timeout',      created: '20 Feb 2026', assignee: 'QA Team' },
  { id: 'QA-3038', summary: '[Automation BUG] Unable to Delete Record Due to Network Error',        created: '20 Feb 2026', assignee: 'QA Team' },
  { id: 'QA-3037', summary: '[Automation BUG] Cannot Save User Preference Due to Validation Error', created: '20 Feb 2026', assignee: 'QA Team' },
]

// ── Component ─────────────────────────────────────────────────
export default function AutomationDashboard({ embedded = false }) {
  const Wrapper = embedded ? 'div' : motion.div
  const wrapperProps = embedded
    ? { className: 'overflow-hidden' }
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: 0.3 },
        className: 'mt-4 rounded-xl overflow-hidden border border-gray-200 dark:border-navy-600 shadow-xl',
      }
  return (
    <Wrapper {...wrapperProps}>
      {/* ── Dashboard header ── */}
      <div className="bg-gradient-to-r from-[#3730a3] to-[#4f46e5] px-5 py-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-base">📊</span>
            </div>
            <div>
              <h4 className="text-white font-bold text-[15px] leading-none">Automation Analytics Dashboard</h4>
              <p className="text-indigo-200 text-[10px] mt-0.5">Real-time insights and comprehensive test reports</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[9px] text-indigo-300 uppercase tracking-wider">Last Updated</p>
              <p className="text-[11px] text-indigo-100 font-mono">Apr 30, 2026, 08:30 PM</p>
            </div>
            <div className="text-[10px] bg-white/10 border border-white/20 text-white px-2.5 py-1.5 rounded-lg font-mono whitespace-nowrap">
              Narayan Das Nitol
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f5f7ff] dark:bg-navy-800 p-4 space-y-4">

        {/* ── Latest run card ── */}
        <div className="bg-gradient-to-br from-[#1e1b4b] to-[#312e81] rounded-xl p-4">
          <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
            <div className="flex items-center gap-2 flex-wrap text-[10px] text-indigo-300">
              <span className="bg-white/10 px-2 py-0.5 rounded">LATEST TEST RUN</span>
              <span className="bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded font-mono">Build #650</span>
              <span className="bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded">STAGE</span>
              <span className="text-indigo-400 font-mono">automation/stage</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="text-[10px] bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 px-2.5 py-1 rounded-lg whitespace-nowrap">📋 Playwright Report</span>
              <span className="text-[10px] bg-orange-600/40 text-orange-200 border border-orange-500/30 px-2.5 py-1 rounded-lg whitespace-nowrap">🔶 Allure Report</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-green-400 text-xl">✅</span>
            <span className="text-white font-black text-2xl">100% Passed</span>
          </div>
          <p className="text-indigo-300 text-[11px] mb-4">Apr 30, 2026, 08:30 PM</p>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[
              { label: 'Total Tests',   value: '89',         color: 'text-white' },
              { label: 'Passed',        value: '89',         color: 'text-green-400' },
              { label: 'Failed',        value: '0',          color: 'text-red-400' },
              { label: 'Flaky',         value: '0',          color: 'text-yellow-400' },
              { label: 'Duration',      value: '4m 35s',     color: 'text-blue-300' },
              { label: 'Triggered By',  value: 'Narayan',    color: 'text-indigo-300' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-white/5 rounded-lg px-2 py-2 text-center">
                <p className="text-[9px] text-indigo-400 uppercase tracking-wide mb-0.5 leading-tight">{label}</p>
                <p className={`font-bold text-sm ${color}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── KPI cards ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: '▶', label: 'Total Runs',       value: '11',   sub: 'All time executions',      color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-white dark:bg-navy-700/60' },
            { icon: '✓', label: 'Success Rate',     value: '98%',  sub: 'Last 10 runs',             color: 'text-green-600 dark:text-green-400',   bg: 'bg-white dark:bg-navy-700/60' },
            { icon: '⚠', label: 'Flaky Test Rate',  value: '0.0%', sub: '0 flaky in last 10 runs',  color: 'text-orange-600 dark:text-orange-400', bg: 'bg-white dark:bg-navy-700/60' },
            { icon: '✎', label: 'Active Tests',     value: '89',   sub: 'In current suite',         color: 'text-blue-600 dark:text-blue-400',     bg: 'bg-white dark:bg-navy-700/60' },
          ].map(({ label, value, sub, color, bg }) => (
            <div key={label} className={`${bg} rounded-xl p-3 border border-gray-100 dark:border-navy-600 shadow-sm`}>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 mb-1">{label}</p>
              <p className={`text-xl font-black ${color}`}>{value}</p>
              <p className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* ── Test run history ── */}
        <div className="bg-white dark:bg-navy-700/60 rounded-xl border border-gray-100 dark:border-navy-600 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 dark:border-navy-600">
            <p className="text-[12px] font-bold text-gray-700 dark:text-gray-200">🔄 Test Run History</p>
            <span className="text-[10px] text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-700">▼ Filters</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="bg-gray-50 dark:bg-navy-800/50 text-gray-400 uppercase tracking-wider">
                  {['Date', 'Status', 'Results', 'Rate', 'Build', 'Bugs', 'Duration'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {runs.map((r, i) => (
                  <tr key={i} className="border-t border-gray-50 dark:border-navy-700 hover:bg-gray-50 dark:hover:bg-navy-700/40">
                    <td className="px-3 py-2 text-gray-500 dark:text-gray-400 whitespace-nowrap font-mono">{r.date}</td>
                    <td className="px-3 py-2 whitespace-nowrap">
                      <span className={`font-semibold ${r.ok ? 'text-green-500' : 'text-red-500'}`}>
                        {r.ok ? '✅ 100% Passed' : '❌ Failed'}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-10 h-1.5 rounded-full bg-gray-200 dark:bg-navy-600 overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: `${r.rate}%` }} />
                        </div>
                        <span className="text-gray-500 dark:text-gray-400">{r.p}P</span>
                        {r.f > 0 && <span className="text-red-400">{r.f}F</span>}
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-1">
                        <div className="w-8 h-1.5 rounded-full bg-green-500/20 overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: `${r.rate}%` }} />
                        </div>
                        <span className="text-gray-600 dark:text-gray-300">{r.rate}%</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 font-mono text-indigo-500 dark:text-indigo-400">#{r.build}</td>
                    <td className={`px-3 py-2 ${r.bugs === 'No bugs' ? 'text-gray-400' : 'text-red-500 font-semibold'}`}>{r.bugs}</td>
                    <td className="px-3 py-2 text-gray-500 dark:text-gray-400 font-mono whitespace-nowrap">{r.dur}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 dark:border-navy-600">
            <span className="text-[10px] text-gray-400">Showing 1 to 5 of 11 test runs</span>
            <div className="flex gap-1">
              <span className="text-[10px] px-2 py-1 rounded border border-gray-200 dark:border-navy-600 text-gray-400 cursor-default">← Previous</span>
              <span className="text-[10px] px-2 py-1 rounded bg-indigo-600 text-white cursor-default">Next →</span>
            </div>
          </div>
        </div>

        {/* ── Charts row ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white dark:bg-navy-700/60 rounded-xl border border-gray-100 dark:border-navy-600 p-3 shadow-sm">
            <p className="text-[11px] font-bold text-gray-600 dark:text-gray-300 mb-2">
              📈 Pass Rate Trend <span className="text-[9px] font-normal text-gray-400">(Last 30 Runs)</span>
            </p>
            <SparkLine data={passRateData} color="#22c55e" fillColor="#22c55e" />
            <div className="flex items-center gap-1.5 mt-1.5">
              <div className="w-4 h-0.5 bg-green-500 rounded" />
              <span className="text-[9px] text-gray-400">Pass Rate %</span>
            </div>
          </div>
          <div className="bg-white dark:bg-navy-700/60 rounded-xl border border-gray-100 dark:border-navy-600 p-3 shadow-sm">
            <p className="text-[11px] font-bold text-gray-600 dark:text-gray-300 mb-2">
              📉 Failure Trend Analysis <span className="text-[9px] font-normal text-gray-400">(Last 30 Runs)</span>
            </p>
            <SparkLine data={failedData} color="#ef4444" fillColor="#ef4444" />
            <div className="flex items-center gap-4 mt-1.5">
              <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-red-500 rounded" /><span className="text-[9px] text-gray-400">Failed Tests</span></div>
              <div className="flex items-center gap-1"><div className="w-4 h-0.5 bg-orange-400 rounded" /><span className="text-[9px] text-gray-400">Flaky Tests</span></div>
            </div>
          </div>
        </div>

        {/* ── Execution timeline ── */}
        <div className="bg-white dark:bg-navy-700/60 rounded-xl border border-gray-100 dark:border-navy-600 p-3 shadow-sm">
          <p className="text-[11px] font-bold text-gray-600 dark:text-gray-300 mb-2">
            ⏱ Execution Timeline <span className="text-[9px] font-normal text-gray-400">(Last 30 Runs)</span>
          </p>
          <SparkLine data={execData} color="#6366f1" fillColor="#6366f1" height={55} />
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="w-4 h-0.5 bg-indigo-500 rounded" />
            <span className="text-[9px] text-gray-400">Execution Time (minutes)</span>
          </div>
        </div>

        {/* ── JIRA bugs ── */}
        <div className="bg-white dark:bg-navy-700/60 rounded-xl border border-gray-100 dark:border-navy-600 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 dark:border-navy-600">
            <div className="flex items-center gap-2">
              <p className="text-[12px] font-bold text-gray-700 dark:text-gray-200">🐛 Reported JIRA Bugs</p>
              <span className="text-[10px] bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded-full font-bold">19</span>
            </div>
            <span className="text-[9px] text-gray-400 hidden sm:block">Auto-reported bugs from the Playwright automation suite</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="bg-gray-50 dark:bg-navy-800/50 text-gray-400 uppercase tracking-wider">
                  {['Issue Key', 'Summary', 'Status', 'Created', 'Priority', 'Assignee'].map((h) => (
                    <th key={h} className="px-3 py-2 text-left font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bugs.map((b, i) => (
                  <tr key={i} className="border-t border-gray-50 dark:border-navy-700 hover:bg-gray-50 dark:hover:bg-navy-700/40">
                    <td className="px-3 py-2.5 font-mono text-indigo-600 dark:text-indigo-400 font-semibold whitespace-nowrap">{b.id}</td>
                    <td className="px-3 py-2.5 text-gray-600 dark:text-gray-300 max-w-[180px] truncate">{b.summary}</td>
                    <td className="px-3 py-2.5">
                      <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">To Do</span>
                    </td>
                    <td className="px-3 py-2.5 text-gray-400 whitespace-nowrap font-mono">{b.created}</td>
                    <td className="px-3 py-2.5">
                      <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full font-semibold">Medium</span>
                    </td>
                    <td className="px-3 py-2.5 text-gray-500 dark:text-gray-400 whitespace-nowrap">{b.assignee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 dark:border-navy-600">
            <span className="text-[10px] text-gray-400">Showing 1 to 4 of 19 bugs</span>
            <div className="flex gap-1">
              <span className="text-[10px] px-2 py-1 rounded border border-gray-200 dark:border-navy-600 text-gray-400 cursor-default">← Previous</span>
              <span className="text-[10px] px-2 py-1 rounded bg-indigo-600 text-white cursor-default">Next →</span>
            </div>
          </div>
        </div>

        {/* ── Footer note ── */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-[10px] text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-700">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
            Custom analytics dashboard — built with React + Playwright CI/CD integration
          </span>
        </div>

      </div>
    </Wrapper>
  )
}
