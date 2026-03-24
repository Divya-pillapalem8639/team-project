import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/authApi'
import useAuth from '../hooks/useAuth'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); setError('') }

  const onSubmit = async e => {
    e.preventDefault(); setLoading(true)
    try {
      const res = await loginUser(form)
      login(res.data.token, res.data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div className="hidden lg:flex w-[45%] flex-col justify-center px-16
                      bg-gradient-to-br from-[#161b22] to-[#0d1117]
                      border-r border-white/[0.06] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full
                        bg-blue-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full
                        bg-purple-500/5 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="text-5xl mb-8">📊</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Know your gap.<br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400
                             bg-clip-text text-transparent">
              Close it fast.
            </span>
          </h1>
          <p className="text-gray-400 text-[15px] leading-relaxed mb-10 max-w-sm">
            Compare your skills to any career role and get a personalised learning roadmap.
          </p>
          <div className="flex gap-8">
            {[['6+', 'Career Roles'], ['38+', 'Skills Mapped'], ['100+', 'Micro Lessons']].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold font-mono text-blue-400">{n}</div>
                <div className="text-xs text-gray-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 bg-[#0d1117]">
        <div className="w-full max-w-[400px] fade-in-up">
          <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Welcome back</h2>
          <p className="text-gray-400 text-sm mb-7">Sign in to your account</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/25 text-red-400
                            text-sm px-4 py-3 rounded-lg mb-5">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase
                                tracking-wider mb-1.5">
                Email Address
              </label>
              <input name="email" type="email" value={form.email} onChange={onChange} required
                placeholder="you@example.com"
                className="w-full bg-[#161b22] border border-white/10 rounded-lg px-4 py-2.5
                           text-sm text-white placeholder-gray-600 outline-none
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase
                                tracking-wider mb-1.5">
                Password
              </label>
              <input name="password" type="password" value={form.password} onChange={onChange} required
                placeholder="••••••••"
                className="w-full bg-[#161b22] border border-white/10 rounded-lg px-4 py-2.5
                           text-sm text-white placeholder-gray-600 outline-none
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50
                         text-white font-semibold py-2.5 rounded-lg text-sm
                         transition-colors mt-1 cursor-pointer">
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 font-medium hover:text-blue-300">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}