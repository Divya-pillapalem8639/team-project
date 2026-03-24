import { useNavigate } from 'react-router-dom'

// status = 'missing' | 'gap'
// skill = { skill_id, skill_name, category, status,
//           student_level, required_level, priority }
// showLearnBtn = true/false (optional)

export default function GapCard({ skill, showLearnBtn = false }) {
  const navigate = useNavigate()

  const priorityConfig = {
    1: { label: 'High Priority',   bg: 'bg-red-500/10',    text: 'text-red-400',    border: 'border-red-500/20' },
    2: { label: 'Medium Priority', bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20' },
    3: { label: 'Low Priority',    bg: 'bg-blue-500/10',   text: 'text-blue-400',   border: 'border-blue-500/20' },
  }

  const statusConfig = {
    missing: {
      dotColor:   'bg-red-500',
      badgeBg:    'bg-red-500/10',
      badgeText:  'text-red-400',
      badgeBorder:'border-red-500/20',
      label:      'Not Started',
      desc:       `You haven't started ${skill.skill_name} yet`,
    },
    gap: {
      dotColor:   'bg-yellow-500',
      badgeBg:    'bg-yellow-500/10',
      badgeText:  'text-yellow-400',
      badgeBorder:'border-yellow-500/20',
      label:      'Below Required',
      desc:       `Currently ${skill.student_level} — needs ${skill.required_level}`,
    },
  }

  const sc = statusConfig[skill.status] || statusConfig.gap
  const pc = priorityConfig[skill.priority] || priorityConfig[2]

  return (
    <div className="bg-[#1c2128] border border-white/8 rounded-xl p-4
                    hover:border-white/14 transition-colors">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`w-2 h-2 rounded-full shrink-0 mt-0.5 ${sc.dotColor}`} />
          <div>
            <div className="text-sm font-semibold text-white">{skill.skill_name}</div>
            <div className="text-xs text-gray-600 mt-0.5">{skill.category}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
                            ${sc.badgeBg} ${sc.badgeText} ${sc.badgeBorder}`}>
            {sc.label}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 mb-3 leading-relaxed pl-4">{sc.desc}</p>

      {/* Footer row */}
      <div className="flex items-center justify-between pl-4">
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
                          ${pc.bg} ${pc.text} ${pc.border}`}>
          {pc.label}
        </span>

        {showLearnBtn && (
          <button
            onClick={() => navigate('/learn')}
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors
                       bg-transparent border-none cursor-pointer font-medium"
          >
            Start Learning →
          </button>
        )}
      </div>
    </div>
  )
}