import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import Navbar from '../components/Navbar'
import api from '../api/axiosInstance'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [form, setForm] = useState({ name: '', email: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) setForm({ name: user.name || '', email: user.email || '' })
  }, [user])

  const onChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); setError(''); setSuccess('') }

  const onSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.put('/auth/profile', form)
      updateUser(res.data.user)
      setSuccess('Profile updated successfully')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile')
    } finally { setLoading(false) }
  }

  return (
    <>
      <Navbar />
      <div className="max-w-xl mx-auto px-6 py-10 mt-10 fade-in-up">
        <h1 className="text-2xl font-bold text-white mb-2">Your Profile</h1>
        <p className="text-gray-400 text-sm mb-8">Manage your account details and preferences.</p>

        {success && <div className="bg-green-500/10 border border-green-500/25 text-green-400 text-sm px-4 py-3 rounded-lg mb-5">{success}</div>}
        {error && <div className="bg-red-500/10 border border-red-500/25 text-red-400 text-sm px-4 py-3 rounded-lg mb-5">{error}</div>}

        <form onSubmit={onSubmit} className="bg-[#1c2128] border border-white/8 rounded-xl p-6 flex flex-col gap-5">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
            <input name="name" type="text" value={form.name} onChange={onChange} required
              className="w-full bg-[#0d1117] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
            <input name="email" type="email" value={form.email} onChange={onChange} required
              className="w-full bg-[#0d1117] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-500 outline-none opacity-70 cursor-not-allowed" disabled title="Email cannot be changed" />
          </div>

          <div className="pt-2 border-t border-white/10 mt-2 flex justify-end">
            <button type="submit" disabled={loading}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors disabled:opacity-50 cursor-pointer">
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
