import React from 'react'

export default function RoadmapStep({ skill, index, isLast, weeksMap, onStartLearning }) {
    const isFirst = index === 0

    return (
        <div className="flex gap-4">
            {/* Left */}
            <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center
                        text-sm font-bold shrink-0 z-10
          ${isFirst
                        ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/20'
                        : 'bg-[#1c2128] border border-white/10 text-gray-500'}`}>
                    {index + 1}
                </div>
                {!isLast && (
                    <div className="w-px flex-1 bg-white/7 my-1.5 min-h-[20px]" />
                )}
            </div>

            {/* Card */}
            <div className={`flex-1 rounded-xl border p-5 mb-3.5
        ${isFirst
                    ? 'bg-blue-500/4 border-blue-500/30'
                    : 'bg-[#1c2128] border-white/7'}`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="text-[15px] font-semibold text-white">
                        {skill.status === 'missing'
                            ? `Learn ${skill.skill_name}`
                            : `Improve ${skill.skill_name} to ${skill.required_level}`}
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full border font-medium shrink-0
            ${isFirst
                            ? 'bg-blue-500/15 text-blue-400 border-blue-500/30'
                            : 'bg-white/4 text-gray-600 border-white/8'}`}>
                        {isFirst ? 'Start Here' : index === 1 ? 'Up Next' : 'Pending'}
                    </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed mb-3">
                    {skill.status === 'missing'
                        ? `You haven't started ${skill.skill_name} yet. Required at ${skill.required_level} level.`
                        : `Currently ${skill.student_level} in ${skill.skill_name}. Target: ${skill.required_level}.`}
                </p>
                <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-gray-600 flex items-center gap-1">
                        ⏱️ Est. {weeksMap[skill.priority] || '2 weeks'}
                    </span>
                    <span className="text-xs text-gray-600">📊 {skill.category}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border
            ${skill.priority === 1
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : skill.priority === 2
                                ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                        {skill.priority === 1 ? 'High Priority' : skill.priority === 2 ? 'Medium' : 'Low'}
                    </span>
                </div>
                {isFirst && (
                    <button onClick={onStartLearning}
                        className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold
                       px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer">
                        Start Learning {skill.skill_name} →
                    </button>
                )}
            </div>
        </div>
    )
}
