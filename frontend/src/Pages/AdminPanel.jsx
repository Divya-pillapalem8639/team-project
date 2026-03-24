import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axiosInstance'
import useAuth from '../hooks/useAuth'
import Navbar from '../components/Navbar'

export default function AdminPanel() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/dashboard'); return }
    api.get('/admin/students')
      .then(res => setStudents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [user, navigate])

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-10">

        <div className="mb-7 fade-in-up">
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm">Overview of all registered students</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-6 fade-in-up">
          {[
            { label: 'Total Students', val: students.length, color: 'text-blue-400' },
            { label: 'With Goals Set', val: students.filter(s => s.goal).length, color: 'text-green-400' },
            { label: 'Total Skills Rated', val: students.reduce((s, st) => s + Number(st.skills_rated || 0), 0), color: 'text-yellow-400' },
          ].map(m => (
            <div key={m.label} className="bg-[#1c2128] border border-white/8 rounded-xl p-5">
              <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-2">{m.label}</div>
              <div className={`text-3xl font-bold font-mono ${m.color}`}>{m.val}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-[#1c2128] border border-white/8 rounded-xl overflow-hidden fade-in-up">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/7">
            <h3 className="text-sm font-semibold text-white">All Students</h3>
            <span className="text-xs text-gray-600 bg-[#21262d] px-3 py-1 rounded-full">
              {students.length} total
            </span>
          </div>

          {loading ? (
            <div className="text-center text-gray-500 py-10 text-sm">Loading...</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/7">
                  {['#', 'Name', 'Email', 'Goal', 'Skills Rated', 'Joined'].map(h => (
                    <th key={h} className="text-left text-[10px] text-gray-600 uppercase
                                           tracking-wider px-5 py-3 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s.id}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4 text-xs text-gray-600 font-mono">{i + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500
                                        flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {s.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-medium text-white">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500">{s.email}</td>
                    <td className="px-5 py-4">
                      {s.goal
                        ? <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10
                                           text-blue-400 border border-blue-500/20">{s.goal}</span>
                        : <span className="text-xs text-gray-600">Not set</span>}
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-500 font-mono">
                      {s.skills_rated || 0}
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-600">
                      {new Date(s.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  )
}