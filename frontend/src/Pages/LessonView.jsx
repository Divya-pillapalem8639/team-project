import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getLessonById, markLessonComplete } from '../api/lessonApi'
import Navbar from '../components/Navbar'

export default function LessonView() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [answer, setAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    getLessonById(lessonId)
      .then(res => setLesson(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [lessonId])

  const complete = async () => {
    setCompleting(true)
    try {
      await markLessonComplete(lessonId, submitted ? 80 : null)
      setDone(true)
    } catch (err) { console.error(err) }
    finally { setCompleting(false) }
  }

  if (loading) return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500">Loading...</div>
    </>
  )

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="fade-in-up">
          <button onClick={() => navigate('/learn')}
            className="border border-white/15 text-gray-400 hover:text-white hover:border-white/30
                       px-4 py-1.5 rounded-lg text-sm mb-7 transition-colors cursor-pointer bg-transparent">
            ← Back to Lessons
          </button>

          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold">
              Day {lesson?.day_number}
            </span>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/12
                             text-blue-400 border border-blue-500/20">
              {lesson?.level}
            </span>
          </div>

          <h1 className="text-3xl font-bold text-white tracking-tight leading-tight mb-7">
            {lesson?.title}
          </h1>

          {/* Content */}
          <div className="bg-[#1c2128] border border-white/8 rounded-xl p-6 mb-5">
            <div className="text-[15px] text-gray-300 leading-[1.9] whitespace-pre-line">
              {lesson?.content}
            </div>
          </div>

          {/* Quiz */}
          {!done && (
            <div className="bg-[#1c2128] border border-white/8 rounded-xl p-6 mb-5">
              <h3 className="text-sm font-semibold text-white mb-2">Quick Check ✏️</h3>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                In your own words, explain the main concept from this lesson.
              </p>
              <textarea value={answer} onChange={e => setAnswer(e.target.value)}
                disabled={submitted} rows={4} placeholder="Type your answer here..."
                className="w-full bg-[#161b22] border border-white/10 rounded-lg px-4 py-3
                           text-sm text-white placeholder-gray-600 outline-none resize-none
                           focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20
                           transition mb-3 disabled:opacity-60" />
              {!submitted ? (
                <button onClick={() => setSubmitted(true)}
                  disabled={answer.trim().length < 10}
                  className="border border-white/15 text-gray-400 hover:text-white hover:border-white/30
                             px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer
                             bg-transparent disabled:opacity-40 disabled:cursor-not-allowed">
                  Submit Answer
                </button>
              ) : (
                <div className="flex items-center gap-2 text-sm text-green-400 bg-green-500/8
                                border border-green-500/20 px-4 py-2.5 rounded-lg">
                  <span className="font-bold">✓</span> Great job! Answer recorded.
                </div>
              )}
            </div>
          )}

          {/* Complete */}
          {!done ? (
            <div className="text-center py-4">
              <button onClick={complete} disabled={completing}
                className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white
                           font-semibold px-10 py-3 rounded-xl text-[15px]
                           transition-colors cursor-pointer">
                {completing ? 'Saving...' : '✓ Mark as Complete'}
              </button>
              <p className="text-xs text-gray-600 mt-2">This will update your streak and progress</p>
            </div>
          ) : (
            <div className="text-center bg-green-500/6 border border-green-500/20
                            rounded-xl p-10">
              <div className="text-4xl mb-4">🎉</div>
              <div className="text-lg font-bold text-green-400 mb-2">Lesson Complete!</div>
              <div className="text-sm text-gray-500 mb-5">
                Your streak has been updated. Keep going!
              </div>
              <button onClick={() => navigate('/learn')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold
                           px-8 py-2.5 rounded-lg text-sm transition-colors cursor-pointer">
                Next Lesson →
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}