import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getGapReport } from '../api/gapApi'
import useAuth from '../hooks/useAuth'
import Navbar from '../components/Navbar'
import { levelToPercent } from '../utils/levelHelpers'

export default function Dashboard() {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getGapReport()
      .then(res => setReport(res.data))
      .catch(err => setError(err.response?.data?.error || 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
        Generating your gap report...
      </div>
    </>
  )

  if (error) return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-400">{error}</p>
        <button onClick={() => navigate('/goals')}
          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-lg
                     text-sm font-semibold cursor-pointer">
          Set Your Goal First →
        </button>
      </div>
    </>
  )

  const readiness = report.readiness_score || 0
  const scoreColor = readiness >= 70 ? '#3fb950'
    : readiness >= 40 ? '#d29922' : '#f85149'

  const allSkills = [...(report.met_skills || []), ...(report.gap_skills || []), ...(report.missing_skills || [])]

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8 pb-16">

        {/* Header */}
        <div className="flex items-center justify-between mb-7 fade-in-up">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">
              Your {report.role_name ? `${report.role_name} ` : ''}Skill Gap Report
            </h1>
            <p className="text-gray-400 text-sm">Hey {user?.name} — here's where you stand</p>
          </div>
          <button onClick={() => navigate('/roadmap')}
            className="border border-white/15 text-gray-400 hover:border-white/30 hover:text-white
                       px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer bg-transparent">
            View Roadmap →
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-3 mb-5 fade-in-up">
          {[
            { label: 'Readiness Score', val: `${readiness}%`, color: scoreColor, sub: 'Target: 80%' },
            { label: 'Skills Missing', val: report.missing_count || 0, color: '#f85149', sub: 'Not started' },
            { label: 'Gaps to Close', val: report.gap_count || 0, color: '#d29922', sub: 'Below required' },
            { label: 'Skills Met', val: `${report.met_count || 0}/${report.total_skills || 0}`, color: '#3fb950', sub: 'Requirements met' },
          ].map(m => (
            <div key={m.label}
              className="bg-[#1c2128] border border-white/8 rounded-xl p-5">
              <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">{m.label}</div>
              <div className="text-3xl font-bold font-mono mb-1" style={{ color: m.color }}>{m.val}</div>
              <div className="text-[11px] text-gray-600">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1.4fr_1fr] gap-4">

          {/* Skill bars */}
          <div className="bg-[#1c2128] border border-white/8 rounded-xl p-5 fade-in-up">
            <h3 className="text-sm font-semibold text-white mb-5">Skill Level vs Required</h3>
            <div className="flex flex-col gap-4">
              {allSkills.map(skill => {
                const pct = levelToPercent(skill.student_level)
                const barColor = skill.status === 'met' ? '#3fb950'
                  : skill.status === 'gap' ? '#d29922' : '#f85149'
                const reqPct = levelToPercent(skill.required_level)
                return (
                  <div key={skill.skill_id}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] font-medium text-white">{skill.skill_name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: barColor }}>
                          {skill.student_level || 'Not added'}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border
                          ${skill.status === 'met'
                            ? 'bg-green-500/12 text-green-400 border-green-500/20'
                            : skill.status === 'gap'
                              ? 'bg-yellow-500/12 text-yellow-400 border-yellow-500/20'
                              : 'bg-red-500/12 text-red-400 border-red-500/20'}`}>
                          {skill.status === 'met' ? '✓ Met' : skill.status === 'gap' ? 'Gap' : 'Missing'}
                        </span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-[#21262d] rounded-full relative">
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: barColor }} />
                      <div className="absolute top-[-2px] bottom-[-2px] w-0.5 bg-white/25 rounded"
                        style={{ left: `${reqPct}%` }} />
                    </div>
                    <div className="text-[10px] text-gray-600 mt-1">
                      Required: {skill.required_level}
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center gap-2 mt-4 text-[10px] text-gray-600">
              <div className="w-5 h-0.5 bg-white/25 rounded" /> White line = required level
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            {/* Donut */}
            <div className="bg-[#1c2128] border border-white/8 rounded-xl p-5 text-center fade-in-up">
              <h3 className="text-sm font-semibold text-white mb-4">Placement Readiness</h3>
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#21262d" strokeWidth="10" />
                  <circle cx="60" cy="60" r="50" fill="none"
                    stroke={scoreColor} strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${(readiness / 100) * 314} 314`}
                    strokeDashoffset="78.5" transform="rotate(-90 60 60)" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-2xl font-bold font-mono" style={{ color: scoreColor }}>
                    {readiness}%
                  </div>
                  <div className="text-[10px] text-gray-600">Ready</div>
                </div>
              </div>
              <div className="flex gap-2 justify-center">
                <span className="text-xs px-3 py-1 rounded-full bg-green-500/12 text-green-400
                                 border border-green-500/20">
                  ✓ {report.met_count || 0} Met
                </span>
                <span className="text-xs px-3 py-1 rounded-full bg-red-500/12 text-red-400
                                 border border-red-500/20">
                  ✗ {(report.missing_count || 0) + (report.gap_count || 0)} Gaps
                </span>
              </div>
            </div>
 
            {/* Critical gaps */}
            <div className="bg-[#1c2128] border border-white/8 rounded-xl p-5 fade-in-up">
              <h3 className="text-sm font-semibold text-white mb-4">Critical Gaps</h3>
              <div className="flex flex-col gap-2.5">
                {[...(report.missing_skills || []), ...(report.gap_skills || [])].slice(0, 5).map(skill => (
                  <div key={skill.skill_id}
                    className="flex items-center gap-3 p-3 bg-[#21262d] rounded-lg border border-white/5">
                    <div className={`w-2 h-2 rounded-full shrink-0
                      ${skill.status === 'missing' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium text-white">{skill.skill_name}</div>
                      <div className="text-[11px] text-gray-500">
                        {skill.status === 'missing'
                          ? 'Not started'
                          : `${skill.student_level} → ${skill.required_level}`}
                      </div>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border shrink-0
                      ${skill.priority === 1
                        ? 'bg-red-500/12 text-red-400 border-red-500/20'
                        : 'bg-yellow-500/12 text-yellow-400 border-yellow-500/20'}`}>
                      {skill.priority === 1 ? 'High' : 'Medium'}
                    </span>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/learn')}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold
                           py-2.5 rounded-lg text-sm transition-colors cursor-pointer">
                Start Learning →
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}