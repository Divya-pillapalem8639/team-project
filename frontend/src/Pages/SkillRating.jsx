import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRoleSkills, saveStudentSkills, getStudentSkills } from '../api/skillApi'
import useAuth from '../hooks/useAuth'
import Navbar from '../components/Navbar'

const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
const levelStyle = {
  Beginner: 'bg-green-500/15 text-green-400 border-green-500/30',
  Intermediate: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
  Advanced: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
}

export default function SkillRating() {
  const [skills, setSkills] = useState([])
  const [ratings, setRatings] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user?.goal_id) { navigate('/goals'); return }
    const load = async () => {
      try {
        const [roleSkills, mySkills] = await Promise.all([
          getRoleSkills(user.goal_id),
          getStudentSkills()
        ])
        setSkills(roleSkills.data)
        const existing = {}
        mySkills.data.forEach(s => { existing[s.skill_id] = s.current_level })
        setRatings(existing)
      } catch { setError('Failed to load skills') }
      finally { setLoading(false) }
    }
    load()
  }, [user, navigate])

  const setLevel = (id, level) => setRatings(p => ({ ...p, [id]: level }))
  const clearLevel = (id) => setRatings(p => { const n = { ...p }; delete n[id]; return n })

  const onSubmit = async () => {
    setSaving(true)
    try {
      const skillsToSave = skills
        .filter(s => ratings[s.id])
        .map(s => ({
          skill_id: s.id,
          current_level: ratings[s.id]
        }))

      if (skillsToSave.length > 0) {
        await saveStudentSkills(skillsToSave)
      }
      navigate('/dashboard')
    } catch { setError('Failed to save') }
    finally { setSaving(false) }
  }

  const ratedCount = skills.filter(s => ratings[s.id]).length

  if (loading) return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
        Loading skills...
      </div>
    </>
  )

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10 pb-28">
        {/* Header */}
        <div className="flex items-start justify-between mb-5 fade-in-up">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-1">
              Rate Your Current Skills
            </h1>
            <p className="text-gray-400 text-sm">
              Be honest — the more accurate you are, the better your gap analysis.
            </p>
          </div>
          <div className="text-right shrink-0 ml-4">
            <div className="text-2xl font-bold font-mono text-blue-400">
              {ratedCount}/{skills.length}
            </div>
            <div className="text-xs text-gray-500">skills rated</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-[#21262d] rounded-full mb-7 overflow-hidden fade-in-up">
          <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${(ratedCount / Math.max(skills.length, 1)) * 100}%` }} />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/25 text-red-400
                          text-sm px-4 py-3 rounded-lg mb-5">{error}</div>
        )}

        {/* Skills */}
        <div className="flex flex-col gap-3 fade-in-up">
          {skills.map((skill, i) => (
            <div key={skill.id}
              className={`flex items-center gap-4 px-5 py-4 rounded-xl border transition-colors
                ${ratings[skill.id]
                  ? 'bg-[#1c2128] border-white/12'
                  : 'bg-[#1c2128] border-white/7'}`}
              style={{ animationDelay: `${i * 0.04}s` }}>
              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-white mb-0.5">{skill.skill_name}</div>
                <div className="text-xs text-gray-500">
                  Required: <span className="text-blue-400">{skill.required_level}</span>
                  {' · '}{skill.category}
                </div>
              </div>

              {/* Level buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => clearLevel(skill.id)}
                  className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors
                    ${!ratings[skill.id]
                      ? 'bg-red-500/12 text-red-400 border-red-500/30'
                      : 'bg-transparent text-gray-600 border-white/8 hover:border-white/16'}`}>
                  None
                </button>
                {LEVELS.map(level => (
                  <button key={level} onClick={() => setLevel(skill.id, level)}
                    className={`text-xs px-3 py-1.5 rounded-full border cursor-pointer transition-colors font-medium
                      ${ratings[skill.id] === level
                        ? levelStyle[level]
                        : 'bg-transparent text-gray-600 border-white/8 hover:border-white/16 hover:text-gray-400'}`}>
                    {level}
                  </button>
                ))}
              </div>

              {/* Tick */}
              <div className="w-5 text-center shrink-0">
                {ratings[skill.id]
                  ? <span className="text-green-400 font-bold">✓</span>
                  : <span className="text-gray-700">—</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0d1117]/95 backdrop-blur-sm
                      border-t border-white/8 px-6 py-4 flex items-center justify-between">
        <div className="text-sm">
          <span className="text-white font-semibold">{ratedCount} skills rated</span>
          {skills.length - ratedCount > 0 && (
            <span className="text-gray-500">
              {' '}— {skills.length - ratedCount} unrated will be marked as None
            </span>
          )}
        </div>
        <button onClick={onSubmit} disabled={saving}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white
                     font-semibold px-7 py-2.5 rounded-xl text-sm transition-colors cursor-pointer">
          {saving ? 'Saving...' : 'Generate Gap Report →'}
        </button>
      </div>
    </>
  )
}