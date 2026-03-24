import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans selection:bg-blue-500/30 overflow-x-hidden relative">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] md:w-[800px] md:h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-[-200px] w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-200px] w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl drop-shadow-lg">📊</div>
          <span className="text-xl font-bold tracking-tight text-white">SkillGap Analyzer</span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/login" className="hidden sm:block text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Log In
          </Link>
          <button onClick={() => navigate('/register')}
            className="bg-white text-black hover:bg-gray-200 px-5 py-2.5 rounded-full text-sm font-semibold transition-all">
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-20 pb-32 mt-[4vh]">
        <div className="max-w-4xl mx-auto text-center fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-8 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            SkillGap 2.0 is Live
          </div>
          <h1 className="text-5xl md:text-[80px] font-extrabold tracking-tight text-white mb-8 leading-[1.05]">
            Bridge the gap to your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              dream tech career.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto mb-10 w-11/12">
            AI-powered skill gap analysis, personalized roadmaps, and micro-learning to get you placement-ready in record time. Don't guess what to learn—know exactly what's missing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => navigate('/register')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(37,99,235,0.6)] flex items-center justify-center gap-2">
              Start Your Journey 🚀
            </button>
            <button onClick={() => navigate('/login')}
              className="w-full sm:w-auto px-8 py-4 bg-[#161b22] hover:bg-[#21262d] border border-white/10 text-white rounded-full font-semibold text-lg transition-all flex items-center justify-center">
              Sign In
            </button>
          </div>
          <div className="mt-10 text-sm text-gray-500 flex items-center justify-center gap-6 font-medium">
            <div className="flex items-center gap-1.5"><span className="text-green-500">✓</span> No credit card required</div>
            <div className="flex items-center gap-1.5"><span className="text-green-500">✓</span> Set up in 2 minutes</div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-6 fade-in-up" style={{ animationDelay: '0.15s' }}>
          {[
            {
              icon: "🎯",
              title: "Discover Your Gap",
              desc: "Compare your current skills with industry standards for roles like Full Stack Developer, Data Scientist, and more."
            },
            {
              icon: "🗺️",
              title: "Smart Roadmap",
              desc: "Get a step-by-step, week-by-week learning plan customized to exactly what you're missing. No fluff."
            },
            {
              icon: "⚡",
              title: "Micro-learning",
              desc: "Close the gaps using bite-sized lessons perfectly curated to meet the required skill level for your goals."
            }
          ].map((feat, i) => (
            <div key={i} className="bg-gradient-to-b from-[#161b22]/80 to-[#0d1117] backdrop-blur-md border border-white/5 rounded-[24px] p-8 hover:bg-[#161b22] hover:border-white/10 transition-all duration-500 transform hover:-translate-y-1.5 shadow-lg group">
              <div className="w-14 h-14 bg-[#21262d] border border-white/5 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-colors">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feat.title}</h3>
              <p className="text-gray-400 leading-relaxed text-[15px]">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="mt-32 pt-20 border-t border-white/[0.04] mb-10 fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-5xl mx-auto">
            {[
              { num: "50+", label: "Career Roles" },
              { num: "10k+", label: "Skills Mapped" },
              { num: "94%", label: "Placement Rate" },
              { num: "24/7", label: "AI Support" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-[40px] font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 mb-1 font-mono tracking-tight">
                  {stat.num}
                </div>
                <div className="text-[11px] text-gray-500/80 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0d1117] relative z-20 text-center py-12 pb-6 mt-16">
        <div className="text-3xl mb-4 opacity-50">📊</div>
        <div className="flex items-center justify-center gap-6 mb-6">
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Terms of Service</a>
          <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">Contact Us</a>
        </div>
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} SkillGap Analyzer. Built for the future.
        </p>
      </footer>
    </div>
  )
}
