import { levelToPercent, levelColor } from '../utils/levelHelpers'

// skill = { skill_name, student_level, required_level, status }
// showLabel = true/false (show skill name above bar)
// compact = true/false (smaller height)

export default function SkillBar({ skill, showLabel = true, compact = false }) {
  const studentPct = levelToPercent(skill.student_level)
  const requiredPct = levelToPercent(skill.required_level)

  const barColor = skill.status === 'met'
    ? '#3fb950'
    : skill.status === 'gap'
    ? '#d29922'
    : '#f85149'

  const statusConfig = {
    met:     { bg: 'bg-green-500/12',  text: 'text-green-400',  border: 'border-green-500/20',  label: '✓ Met' },
    gap:     { bg: 'bg-yellow-500/12', text: 'text-yellow-400', border: 'border-yellow-500/20', label: 'Gap' },
    missing: { bg: 'bg-red-500/12',    text: 'text-red-400',    border: 'border-red-500/20',    label: 'Missing' },
  }

  const sc = statusConfig[skill.status] || statusConfig.missing
  const barHeight = compact ? 'h-1' : 'h-1.5'

  return (
    <div className="flex flex-col gap-1.5">
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-medium text-white">{skill.skill_name}</span>
          <div className="flex items-center gap-2">
            <span className="text-xs" style={{ color: barColor }}>
              {skill.student_level || 'Not added'}
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
                              ${sc.bg} ${sc.text} ${sc.border}`}>
              {sc.label}
            </span>
          </div>
        </div>
      )}

      {/* Track */}
      <div className={`${barHeight} bg-[#21262d] rounded-full relative`}>
        {/* Fill */}
        <div
          className={`${barHeight} rounded-full transition-all duration-700`}
          style={{ width: `${studentPct}%`, background: barColor }}
        />
        {/* Required level marker */}
        <div
          className="absolute top-[-3px] bottom-[-3px] w-0.5 bg-white/30 rounded"
          style={{ left: `${requiredPct}%` }}
          title={`Required: ${skill.required_level}`}
        />
      </div>

      {/* Hint */}
      {!compact && (
        <div className="text-[10px] text-gray-600">
          Required: {skill.required_level}
        </div>
      )}
    </div>
  )
}