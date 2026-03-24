// streakCount = number (days in a row)
// size = 'sm' | 'md' | 'lg'
// showLabel = true/false

export default function StreakBadge({ streakCount = 0, size = 'md', showLabel = true }) {

  // Color changes based on streak length
  const getStreakStyle = (count) => {
    if (count >= 14) return { flame: '🔥', color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', label: 'On fire!' }
    if (count >= 7)  return { flame: '🔥', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', label: 'Great streak!' }
    if (count >= 3)  return { flame: '⚡', color: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/20',   label: 'Building up' }
    if (count >= 1)  return { flame: '✨', color: 'text-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/20',  label: 'Getting started' }
    return             { flame: '💤', color: 'text-gray-500',   bg: 'bg-white/4',       border: 'border-white/10',     label: 'No streak yet' }
  }

  const sizeConfig = {
    sm: { wrap: 'px-2.5 py-1',    icon: 'text-sm',  num: 'text-sm',    label: 'text-[10px]' },
    md: { wrap: 'px-3.5 py-2',    icon: 'text-base', num: 'text-base',  label: 'text-xs' },
    lg: { wrap: 'px-5 py-3',      icon: 'text-xl',  num: 'text-2xl',   label: 'text-sm' },
  }

  const style = getStreakStyle(streakCount)
  const sz = sizeConfig[size] || sizeConfig.md

  return (
    <div className={`inline-flex items-center gap-2 rounded-xl border
                     ${style.bg} ${style.border} ${sz.wrap}`}>
      <span className={sz.icon}>{style.flame}</span>

      <div className="flex flex-col leading-tight">
        <span className={`font-bold font-mono ${style.color} ${sz.num}`}>
          {streakCount} {streakCount === 1 ? 'day' : 'days'}
        </span>
        {showLabel && (
          <span className={`text-gray-500 ${sz.label}`}>{style.label}</span>
        )}
      </div>
    </div>
  )
}