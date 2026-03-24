import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const links = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/goals',     label: 'Goals',     icon: '🎯' },
  { path: '/skills',    label: 'My Skills', icon: '🧠' },
  { path: '/roadmap',   label: 'Roadmap',   icon: '🗺️' },
  { path: '/learn',     label: 'Learn',     icon: '📚' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 h-14
                    bg-[#161b22] border-b border-white/[0.07]">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <span className="text-xl">📊</span>
        <span className="text-[15px] font-bold tracking-tight text-white">SkillGap</span>
      </div>

      {/* Links */}
      <div className="flex items-center gap-1">
        {links.map(l => (
          <Link key={l.path} to={l.path}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium
                        transition-colors no-underline
                        ${pathname === l.path
                          ? 'bg-blue-500/15 text-blue-400'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <span className="text-sm">{l.icon}</span>
            {l.label}
          </Link>
        ))}
        {user?.role === 'admin' && (
          <Link to="/admin"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium
                        transition-colors no-underline
                        ${pathname === '/admin'
                          ? 'bg-blue-500/15 text-blue-400'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            ⚙️ Admin
          </Link>
        )}
      </div>

      {/* User */}
      <div className="flex items-center gap-3">
        <Link to="/profile" className="flex items-center gap-2 group cursor-pointer no-underline">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500
                          flex items-center justify-center text-white text-xs font-bold
                          group-hover:ring-2 ring-blue-500/50 transition-all">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <span className="text-sm text-white font-medium group-hover:text-blue-400 transition-colors">
            {user?.name}
          </span>
        </Link>
        <button onClick={() => { logout(); navigate('/login') }}
          className="text-xs text-gray-400 border border-white/10 px-3 py-1.5 rounded-lg
                     hover:border-red-500/50 hover:text-red-400 transition-colors bg-transparent cursor-pointer">
          Logout
        </button>
      </div>
    </nav>
  )
}