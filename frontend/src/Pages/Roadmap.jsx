import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getGapReport } from '../api/gapApi'
import Navbar from '../components/Navbar'
import RoadmapStep from '../components/RoadmapStep'

export default function Roadmap() {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getGapReport()
      .then(res => setReport(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
        Building your roadmap...
      </div>
    </>
  )

  const roadmap = report?.roadmap || []
  const weeksMap = { 1: '2 weeks', 2: '3 weeks', 3: '4 weeks' }

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">

        <div className="flex items-start justify-between mb-8 fade-in-up">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">
              Your Learning Roadmap
            </h1>
            <p className="text-gray-400 text-sm">
              {roadmap.length} steps to close your skill gaps
            </p>
          </div>
          <button onClick={() => navigate('/dashboard')}
            className="border border-white/15 text-gray-400 hover:text-white hover:border-white/30
                       px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer bg-transparent">
            ← Back
          </button>
        </div>

        {/* Progress */}
        <div className="bg-[#1c2128] border border-white/8 rounded-xl p-4 mb-6
                        flex items-center gap-5 fade-in-up">
          <div className="flex-1">
            <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">
              Overall Progress
            </div>
            <div className="h-1.5 bg-[#21262d] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full w-0" />
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold font-mono text-blue-400">0/{roadmap.length}</div>
            <div className="text-[10px] text-gray-600">steps done</div>
          </div>
        </div>

        {/* Met skills */}
        {report?.met_skills.length > 0 && (
          <div className="bg-green-500/5 border border-green-500/15 rounded-xl p-4 mb-6 fade-in-up">
            <div className="text-xs text-green-400 font-semibold mb-3">
              Already meeting requirements ✓
            </div>
            <div className="flex flex-wrap gap-2">
              {report.met_skills.map(s => (
                <span key={s.skill_id}
                  className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400
                             border border-green-500/20">
                  ✓ {s.skill_name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Steps */}
        <div className="flex flex-col fade-in-up">
          {roadmap.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-4xl mb-4">🎉</div>
              <div className="text-lg font-bold text-green-400 mb-2">You're placement ready!</div>
              <div className="text-sm text-gray-500">All required skills are meeting their targets.</div>
            </div>
          ) : roadmap.map((skill, i) => (
            <RoadmapStep
              key={skill.skill_id}
              skill={skill}
              index={i}
              isLast={i === roadmap.length - 1}
              weeksMap={weeksMap}
              onStartLearning={() => navigate('/learn')}
            />
          ))}
        </div>
      </div>
    </>
  )
}