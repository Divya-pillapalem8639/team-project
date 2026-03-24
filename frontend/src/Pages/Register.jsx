import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/authApi'
import useAuth from '../hooks/useAuth'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); setError('') }

  const onSubmit = async e => {
    e.preventDefault()
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      const res = await registerUser(form)
      login(res.data.token, res.data.user)
      navigate('/goals')
    } catch (err) {
      console.error('Registration error detailing:', err.response?.data || err.message);
      setError(err.response?.data?.error || err.message || 'Registration failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex w-[45%] flex-col justify-center px-16
                      bg-gradient-to-br from-[#161b22] to-[#0d1117]
                      border-r border-white/[0.06] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full
                        bg-purple-500/5 blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="text-5xl mb-8">🚀</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Start your<br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400
                             bg-clip-text text-transparent">
              learning journey.
            </span>
          </h1>
          <p className="text-gray-400 text-[15px] leading-relaxed mb-10 max-w-sm">
            Create your account and discover exactly what skills you need to land your dream role.
          </p>
          <div className="flex flex-col gap-3">
            {['Personalised skill gap analysis', 'Daily micro lessons',
              'Streak tracking & progress', 'Placement-ready roadmap'].map(f => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="text-green-400">✓</span> {f}
                </div>
              ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 bg-[#0d1117]">
        <div className="w-full max-w-[400px] fade-in-up">
          <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Create account</h2>
          <p className="text-gray-400 text-sm mb-7">Free to join, always</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/25 text-red-400
                            text-sm px-4 py-3 rounded-lg mb-5">{error}</div>
          )}

          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            {[
              { name: 'name', type: 'text', label: 'Full Name', ph: 'username' },
              { name: 'email', type: 'email', label: 'Email Address', ph: 'you@example.com' },
              { name: 'password', type: 'password', label: 'Password', ph: 'Min 6 characters' },
            ].map(f => (
              <div key={f.name}>
                <label className="block text-xs font-medium text-gray-400 uppercase
                                  tracking-wider mb-1.5">{f.label}</label>
                <input name={f.name} type={f.type} value={form[f.name]}
                  onChange={onChange} required placeholder={f.ph}
                  className="w-full bg-[#161b22] border border-white/10 rounded-lg px-4 py-2.5
                             text-sm text-white placeholder-gray-600 outline-none
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition" />
              </div>
            ))}
            <button type="submit" disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50
                         text-white font-semibold py-2.5 rounded-lg text-sm
                         transition-colors mt-1 cursor-pointer">
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 font-medium hover:text-blue-300">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}