import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllRoles, setStudentGoal } from '../api/skillApi'
import useAuth from '../hooks/useAuth'
import Navbar from '../components/Navbar'

export default function GoalSelection() {
  const [roles, setRoles] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    getAllRoles()
      .then(res => { setRoles(res.data); if (user?.goal_id) setSelected(user.goal_id) })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [user])

  const handleContinue = async () => {
    if (!selected) return
    setSaving(true)
    try {
      await setStudentGoal(selected)
      updateUser({ goal_id: selected })
      navigate('/skills')
    } catch (err) { console.error(err) }
    finally { setSaving(false) }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-10 fade-in-up">
          <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
            What's your career goal?
          </h1>
          <p className="text-gray-400 text-[15px] max-w-lg mx-auto leading-relaxed">
            Select the role you're targeting — we'll build your skill gap report based on
            what that role requires.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-12">Loading roles...</div>
        ) : (
          <div className="grid grid-cols-2 gap-4 mb-10 fade-in-up">
            {roles.map(role => (
              <div key={role.id} onClick={() => setSelected(role.id)}
                className={`relative p-6 rounded-xl border cursor-pointer transition-all duration-150
                  ${selected === role.id
                    ? 'border-blue-500 bg-blue-500/8'
                    : 'border-white/8 bg-[#1c2128] hover:border-white/16 hover:bg-[#21262d]'}`}>
                {selected === role.id && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-blue-500
                                  flex items-center justify-center text-white text-[10px] font-bold">
                    ✓
                  </div>
                )}
                <div className="text-3xl mb-3">{role.icon}</div>
                <div className="text-[15px] font-semibold text-white mb-1">{role.role_name}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{role.description}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center fade-in-up">
          <button onClick={handleContinue} disabled={!selected || saving}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed
                       text-white font-semibold px-10 py-3 rounded-xl text-[15px]
                       transition-colors cursor-pointer">
            {saving ? 'Saving...' : 'Continue to Skill Rating →'}
          </button>
        </div>
      </div>
    </>
  )
}