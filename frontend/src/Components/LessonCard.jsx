import { useNavigate } from 'react-router-dom'

// lesson = { id, title, day_number, level, status, quiz_score }
// skillName = string (optional, shown as subtitle)

export default function LessonCard({ lesson, skillName = '' }) {
  const navigate = useNavigate()

  const isDone = lesson.status === 'done'

  return (
    <div className={`rounded-xl border p-5 transition-all duration-150 flex flex-col gap-3
      ${isDone
        ? 'bg-green-500/4 border-green-500/20'
        : 'bg-[#1c2128] border-white/7 hover:border-white/14'}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">
          Day {lesson.day_number}
          {skillName && <span className="text-gray-700"> · {skillName}</span>}
        </span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
          ${isDone
            ? 'bg-green-500/12 text-green-400 border-green-500/20'
            : 'bg-white/4 text-gray-600 border-white/8'}`}>
          {isDone ? '✓ Done' : 'Not started'}
        </span>
      </div>

      {/* Title */}
      <div className="text-[14px] font-semibold text-white leading-snug flex-1">
        {lesson.title}
      </div>

      {/* Level badge */}
      <div>
        <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-medium
          ${lesson.level === 'Beginner'
            ? 'bg-green-500/10 text-green-400 border-green-500/20'
            : lesson.level === 'Intermediate'
            ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
          {lesson.level}
        </span>
      </div>

      {/* Quiz score (if completed) */}
      {isDone && lesson.quiz_score != null && (
        <div className="text-xs text-gray-500">
          Quiz score:{' '}
          <span className="text-blue-400 font-semibold">{lesson.quiz_score}%</span>
        </div>
      )}

      {/* Action button */}
      <button
        onClick={() => navigate(`/lesson/${lesson.id}`)}
        className={`w-full py-2 rounded-lg text-xs font-semibold
                    transition-colors cursor-pointer mt-auto
          ${isDone
            ? 'border border-white/15 text-gray-400 hover:text-white hover:border-white/30 bg-transparent'
            : 'bg-blue-600 hover:bg-blue-500 text-white border-none'}`}
      >
        {isDone ? 'Review Lesson' : 'Start Lesson →'}
      </button>
    </div>
  )
}