// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { getGapReport } from '../api/gapApi'
// import { getLessonsForSkill } from '../api/lessonApi'
// import Navbar from '../components/Navbar'

// export default function MicroLearning() {
//   const [report, setReport] = useState(null)
//   const [selected, setSelected] = useState(null)
//   const [lessons, setLessons] = useState([])
//   const [loadingReport, setLoadingReport] = useState(true)
//   const [loadingLessons, setLoadingLessons] = useState(false)
//   const navigate = useNavigate()

//   useEffect(() => {
//     getGapReport().then(res => {
//       setReport(res.data)
//       const first = res.data.roadmap?.[0]
//       if (first) { setSelected(first); fetchLessons(first.skill_id) }
//     }).catch(console.error).finally(() => setLoadingReport(false))
//   }, [])

//   const fetchLessons = async id => {
//     setLoadingLessons(true)
//     try { const res = await getLessonsForSkill(id); setLessons(res.data) }
//     catch { setLessons([]) }
//     finally { setLoadingLessons(false) }
//   }

//   const selectSkill = skill => { setSelected(skill); fetchLessons(skill.skill_id) }

//   if (loadingReport) return (
//     <>
//       <Navbar />
//       <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
//         Loading your learning plan...
//       </div>
//     </>
//   )

//   const gapSkills = [...(report?.missing_skills||[]), ...(report?.gap_skills||[])]
//   const doneCount = lessons.filter(l => l.status === 'done').length

//   return (
//     <>
//       <Navbar />
//       <div className="flex h-[calc(100vh-56px)]">

//         {/* Sidebar */}
//         <div className="w-64 bg-[#161b22] border-r border-white/7 flex flex-col p-4 overflow-y-auto shrink-0">
//           <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1">
//             Gap Skills
//           </div>
//           <div className="text-xs text-gray-600 mb-4">Select a skill to learn</div>

//           <div className="flex flex-col gap-1.5 mb-6">
//             {gapSkills.length === 0 ? (
//               <div className="text-center py-6">
//                 <div className="text-2xl mb-2">🎉</div>
//                 <div className="text-xs text-gray-500">No skill gaps!</div>
//               </div>
//             ) : gapSkills.map(skill => (
//               <div key={skill.skill_id} onClick={() => selectSkill(skill)}
//                 className={`flex items-center justify-between p-3 rounded-lg cursor-pointer
//                             transition-colors border
//                   ${selected?.skill_id === skill.skill_id
//                     ? 'bg-blue-500/10 border-blue-500/25'
//                     : 'bg-transparent border-transparent hover:bg-white/4 hover:border-white/7'}`}>
//                 <div>
//                   <div className="text-xs font-semibold text-white">{skill.skill_name}</div>
//                   <div className="text-[10px] text-gray-600 mt-0.5">
//                     {skill.status === 'missing'
//                       ? 'Not started'
//                       : `${skill.student_level} → ${skill.required_level}`}
//                   </div>
//                 </div>
//                 <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
//                   ${skill.status === 'missing'
//                     ? 'bg-red-500/12 text-red-400 border-red-500/20'
//                     : 'bg-yellow-500/12 text-yellow-400 border-yellow-500/20'}`}>
//                   {skill.status === 'missing' ? 'New' : 'Gap'}
//                 </span>
//               </div>
//             ))}
//           </div>

//           {report?.met_skills.length > 0 && (
//             <div className="border-t border-white/7 pt-4">
//               <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-3">
//                 Completed ✓
//               </div>
//               {report.met_skills.map(s => (
//                 <div key={s.skill_id} className="flex items-center gap-2 px-2 py-1.5 text-xs text-gray-500">
//                   <span className="text-green-400 font-bold">✓</span> {s.skill_name}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Main */}
//         <div className="flex-1 overflow-y-auto p-8">
//           {!selected ? (
//             <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
//               <div className="text-4xl mb-4">📚</div>
//               <div className="text-lg font-semibold text-white mb-2">Select a skill to start</div>
//               <div className="text-sm text-gray-500">Choose a skill from the left to see your lessons</div>
//             </div>
//           ) : (
//             <>
//               <div className="flex items-start justify-between mb-4 fade-in-up">
//                 <div>
//                   <h2 className="text-xl font-bold text-white tracking-tight mb-1">
//                     {selected.skill_name}
//                   </h2>
//                   <p className="text-sm text-gray-400">
//                     {selected.status === 'missing'
//                       ? `Target level: ${selected.required_level}`
//                       : `${selected.student_level} → ${selected.required_level}`}
//                   </p>
//                 </div>
//                 {lessons.length > 0 && (
//                   <div className="text-right">
//                     <div className="text-xl font-bold font-mono text-blue-400">
//                       {doneCount}/{lessons.length}
//                     </div>
//                     <div className="text-[10px] text-gray-600">completed</div>
//                   </div>
//                 )}
//               </div>

//               {lessons.length > 0 && (
//                 <div className="h-1 bg-[#21262d] rounded-full mb-6 overflow-hidden fade-in-up">
//                   <div className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all"
//                     style={{ width:`${(doneCount/lessons.length)*100}%` }} />
//                 </div>
//               )}

//               {loadingLessons ? (
//                 <div className="text-center py-10 text-gray-500 text-sm">Loading lessons...</div>
//               ) : lessons.length === 0 ? (
//                 <div className="bg-[#1c2128] border border-white/8 rounded-xl p-10 text-center">
//                   <div className="text-3xl mb-3">📝</div>
//                   <div className="text-sm font-semibold text-white mb-2">
//                     No lessons yet for {selected.skill_name}
//                   </div>
//                   <div className="text-xs text-gray-500">Lessons will be added by admin soon.</div>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 fade-in-up">
//                   {lessons.map((lesson, i) => (
//                     <div key={lesson.id}
//                       className={`rounded-xl border p-5 transition-colors
//                         ${lesson.status === 'done'
//                           ? 'bg-green-500/4 border-green-500/20'
//                           : 'bg-[#1c2128] border-white/7 hover:border-white/14'}`}
//                       style={{ animationDelay:`${i*0.05}s` }}>
//                       <div className="flex items-center justify-between mb-3">
//                         <span className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold">
//                           Day {lesson.day_number}
//                         </span>
//                         <span className={`text-[10px] px-2 py-0.5 rounded-full border
//                           ${lesson.status === 'done'
//                             ? 'bg-green-500/12 text-green-400 border-green-500/20'
//                             : 'bg-white/4 text-gray-600 border-white/8'}`}>
//                           {lesson.status === 'done' ? '✓ Done' : 'Not started'}
//                         </span>
//                       </div>
//                       <div className="text-[14px] font-semibold text-white leading-snug mb-4">
//                         {lesson.title}
//                       </div>
//                       {lesson.quiz_score != null && (
//                         <div className="text-xs text-gray-500 mb-3">
//                           Score: <span className="text-blue-400 font-semibold">{lesson.quiz_score}%</span>
//                         </div>
//                       )}
//                       <button onClick={() => navigate(`/lesson/${lesson.id}`)}
//                         className={`w-full py-2 rounded-lg text-xs font-semibold
//                                     transition-colors cursor-pointer
//                           ${lesson.status === 'done'
//                             ? 'border border-white/15 text-gray-400 hover:text-white hover:border-white/30 bg-transparent'
//                             : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
//                         {lesson.status === 'done' ? 'Review' : 'Start Lesson →'}
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </>
//           )}
//         </div>
//       </div>
//     </>
//   )
// }



import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getGapReport } from '../api/gapApi'
import { getLessonsForSkill } from '../api/lessonApi'
import Navbar from '../components/Navbar'

// ── Curated resources per skill ──────────────────────────────────────────────
const RESOURCES = {
  'DSA': {
    videos: [
      { title: 'DSA Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=8hly31xKli0', duration: '8h' },
      { title: 'Data Structures Easy to Advanced – William Fiset', url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM', duration: '8h' },
      { title: 'DSA in Python – Tech With Tim', url: 'https://www.youtube.com/watch?v=pkYVOmU3MgA', duration: '3h' },
    ],
    articles: [
      { title: 'GeeksForGeeks – DSA Roadmap', url: 'https://www.geeksforgeeks.org/learn-data-structures-and-algorithms-dsa-tutorial/' },
      { title: 'LeetCode – DSA Practice', url: 'https://leetcode.com/explore/learn/' },
    ],
  },
  'DBMS': {
    videos: [
      { title: 'DBMS Full Course – Gate Smashers', url: 'https://www.youtube.com/watch?v=kBdlM6hNDAE', duration: '12h' },
      { title: 'Database Design Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=ztHopE5Wnpc', duration: '8h' },
    ],
    articles: [
      { title: 'GeeksForGeeks – DBMS Concepts', url: 'https://www.geeksforgeeks.org/dbms/' },
      { title: 'W3Schools – SQL Tutorial', url: 'https://www.w3schools.com/sql/' },
    ],
  },
  'OOP': {
    videos: [
      { title: 'OOP in Python – Corey Schafer', url: 'https://www.youtube.com/watch?v=ZDa-Z5JzLYM', duration: '2h' },
      { title: 'Object Oriented Programming – freeCodeCamp', url: 'https://www.youtube.com/watch?v=SiBw7os-_zI', duration: '2h' },
    ],
    articles: [
      { title: 'GeeksForGeeks – OOP Concepts', url: 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/' },
      { title: 'MDN – OOP JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming' },
    ],
  },
  'Operating Systems': {
    videos: [
      { title: 'OS Full Course – Gate Smashers', url: 'https://www.youtube.com/watch?v=xw_OuOhjauw', duration: '10h' },
      { title: 'Operating Systems – Neso Academy', url: 'https://www.youtube.com/watch?v=vBURTt97EkA', duration: '6h' },
    ],
    articles: [
      { title: 'GeeksForGeeks – OS Concepts', url: 'https://www.geeksforgeeks.org/operating-systems/' },
      { title: 'OSDev Wiki', url: 'https://wiki.osdev.org/Main_Page' },
    ],
  },
  'Computer Networks': {
    videos: [
      { title: 'Computer Networks – Gate Smashers', url: 'https://www.youtube.com/watch?v=JFF2vJaN0Cw', duration: '10h' },
      { title: 'Networking Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=qiQR5rTSshw', duration: '9h' },
    ],
    articles: [
      { title: 'GeeksForGeeks – CN Notes', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
      { title: 'Cisco Networking Basics', url: 'https://www.netacad.com/courses/networking/networking-basics' },
    ],
  },
  'Web Development': {
    videos: [
      { title: 'Full Stack Web Dev – freeCodeCamp', url: 'https://www.youtube.com/watch?v=nu_pCVPKzTk', duration: '6h' },
      { title: 'HTML & CSS Crash Course – Traversy Media', url: 'https://www.youtube.com/watch?v=UB1O30fR-EE', duration: '1h' },
    ],
    articles: [
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/' },
      { title: 'The Odin Project', url: 'https://www.theodinproject.com/' },
    ],
  },
  'React': {
    videos: [
      { title: 'React Full Course 2024 – Dave Gray', url: 'https://www.youtube.com/watch?v=RVFAyFWO4go', duration: '9h' },
      { title: 'React Crash Course – Traversy Media', url: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8', duration: '2h' },
    ],
    articles: [
      { title: 'React Official Docs', url: 'https://react.dev/learn' },
      { title: 'React Hooks Guide', url: 'https://www.w3schools.com/react/react_hooks.asp' },
    ],
  },
  'Node.js': {
    videos: [
      { title: 'Node.js Full Course – Traversy Media', url: 'https://www.youtube.com/watch?v=fBNz5xF-Kx4', duration: '1.5h' },
      { title: 'Node.js & Express – Dave Gray', url: 'https://www.youtube.com/watch?v=f2EqECiTBL8', duration: '9h' },
    ],
    articles: [
      { title: 'Node.js Official Docs', url: 'https://nodejs.org/en/docs/' },
      { title: 'The Node Beginner Book', url: 'https://www.nodebeginner.org/' },
    ],
  },
  'Python': {
    videos: [
      { title: 'Python Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw', duration: '4h' },
      { title: 'Python for Beginners – Mosh', url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', duration: '6h' },
    ],
    articles: [
      { title: 'Python Official Docs', url: 'https://docs.python.org/3/tutorial/' },
      { title: 'Real Python Tutorials', url: 'https://realpython.com/' },
    ],
  },
  'Machine Learning': {
    videos: [
      { title: 'ML Full Course – Andrew Ng (Coursera)', url: 'https://www.youtube.com/watch?v=PPLop4L2eGk', duration: '10h' },
      { title: 'Machine Learning – freeCodeCamp', url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg', duration: '10h' },
    ],
    articles: [
      { title: 'Scikit-Learn Documentation', url: 'https://scikit-learn.org/stable/user_guide.html' },
      { title: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
    ],
  },
  'Deep Learning': {
    videos: [
      { title: 'Deep Learning Specialization – deeplearning.ai', url: 'https://www.youtube.com/watch?v=CS4cs9xVecg', duration: '8h' },
      { title: 'PyTorch Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA', duration: '25h' },
    ],
    articles: [
      { title: 'Fast.ai – Practical Deep Learning', url: 'https://course.fast.ai/' },
      { title: 'TensorFlow Tutorials', url: 'https://www.tensorflow.org/tutorials' },
    ],
  },
  'SQL': {
    videos: [
      { title: 'SQL Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', duration: '4h' },
      { title: 'MySQL Crash Course – Traversy Media', url: 'https://www.youtube.com/watch?v=9ylj9NR0Lcg', duration: '1.5h' },
    ],
    articles: [
      { title: 'SQLZoo – Interactive SQL', url: 'https://sqlzoo.net/' },
      { title: 'Mode Analytics SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
    ],
  },
  'AWS': {
    videos: [
      { title: 'AWS Full Course 2024 – freeCodeCamp', url: 'https://www.youtube.com/watch?v=NhDYbskXRgc', duration: '10h' },
      { title: 'AWS Cloud Practitioner – Andrew Brown', url: 'https://www.youtube.com/watch?v=3hLmDS179YE', duration: '11h' },
    ],
    articles: [
      { title: 'AWS Official Docs', url: 'https://docs.aws.amazon.com/' },
      { title: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
    ],
  },
  'Docker': {
    videos: [
      { title: 'Docker Full Course – TechWorld with Nana', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', duration: '3h' },
      { title: 'Docker Crash Course – Traversy Media', url: 'https://www.youtube.com/watch?v=Kyx2PsuwomE', duration: '1h' },
    ],
    articles: [
      { title: 'Docker Official Docs', url: 'https://docs.docker.com/get-started/' },
      { title: 'Docker Handbook – freeCodeCamp', url: 'https://www.freecodecamp.org/news/the-docker-handbook/' },
    ],
  },
  'Kubernetes': {
    videos: [
      { title: 'Kubernetes Full Course – TechWorld with Nana', url: 'https://www.youtube.com/watch?v=X48VuDVv0do', duration: '4h' },
      { title: 'Kubernetes Crash Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=s_o8dwzRlu4', duration: '1h' },
    ],
    articles: [
      { title: 'Kubernetes Official Docs', url: 'https://kubernetes.io/docs/home/' },
      { title: 'Kubernetes Learning Path', url: 'https://kubernetes.io/docs/tutorials/' },
    ],
  },
  'Linux': {
    videos: [
      { title: 'Linux Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=sWbUDq4S6Y8', duration: '5h' },
      { title: 'Linux Command Line – The Odin Project', url: 'https://www.youtube.com/watch?v=ZtqBQ68cfJc', duration: '3h' },
    ],
    articles: [
      { title: 'Linux Journey', url: 'https://linuxjourney.com/' },
      { title: 'The Linux Command Line (Free Book)', url: 'https://linuxcommand.org/tlcl.php' },
    ],
  },
  'Network Security': {
    videos: [
      { title: 'Network Security Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=E03gh1huvW4', duration: '8h' },
      { title: 'CompTIA Security+ – Professor Messer', url: 'https://www.youtube.com/watch?v=9NE33fpQuw8', duration: '15h' },
    ],
    articles: [
      { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { title: 'Cybersecurity Roadmap', url: 'https://roadmap.sh/cyber-security' },
    ],
  },
  'Ethical Hacking': {
    videos: [
      { title: 'Ethical Hacking Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE', duration: '15h' },
      { title: 'Kali Linux Tutorial – NetworkChuck', url: 'https://www.youtube.com/watch?v=lZAoFs75_cs', duration: '2h' },
    ],
    articles: [
      { title: 'HackTheBox Academy', url: 'https://academy.hackthebox.com/' },
      { title: 'TryHackMe – Learning Paths', url: 'https://tryhackme.com/paths' },
    ],
  },
  'Cryptography': {
    videos: [
      { title: 'Cryptography Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=AQDCe585Lnc', duration: '11h' },
      { title: 'Cryptography – Khan Academy', url: 'https://www.youtube.com/watch?v=AQDCe585Lnc', duration: '3h' },
    ],
    articles: [
      { title: 'Crypto101 (Free Book)', url: 'https://www.crypto101.io/' },
      { title: 'Cryptopals Challenges', url: 'https://cryptopals.com/' },
    ],
  },
  'Git': {
    videos: [
      { title: 'Git & GitHub Full Course – freeCodeCamp', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', duration: '1h' },
      { title: 'Git Tutorial – Traversy Media', url: 'https://www.youtube.com/watch?v=SWYqp7iY_Tc', duration: '40m' },
    ],
    articles: [
      { title: 'Pro Git Book (Free)', url: 'https://git-scm.com/book/en/v2' },
      { title: 'Learn Git Branching (Interactive)', url: 'https://learngitbranching.js.org/' },
    ],
  },
}

const getResources = (skillName) =>
  RESOURCES[skillName] || {
    videos: [
      { title: `Search "${skillName}" on YouTube`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(skillName + ' tutorial')}`, duration: 'varies' },
    ],
    articles: [
      { title: `GeeksForGeeks – ${skillName}`, url: `https://www.geeksforgeeks.org/search/?q=${encodeURIComponent(skillName)}` },
    ],
  }

export default function MicroLearning() {
  const [report, setReport] = useState(null)
  const [selected, setSelected] = useState(null)
  const [lessons, setLessons] = useState([])
  const [loadingReport, setLoadingReport] = useState(true)
  const [loadingLessons, setLoadingLessons] = useState(false)
  const [activeTab, setActiveTab] = useState('lessons') // 'lessons' | 'resources'
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    getGapReport().then(res => {
      setReport(res.data)
      // Check if navigated from Roadmap with a specific skill
      const fromRoadmap = location.state?.selectedSkill
      const first = fromRoadmap || res.data.roadmap?.[0]
      if (first) {
        setSelected(first)
        fetchLessons(first.skill_id)
      }
    }).catch(console.error).finally(() => setLoadingReport(false))
  }, [])

  const fetchLessons = async id => {
    setLoadingLessons(true)
    try { const res = await getLessonsForSkill(id); setLessons(res.data) }
    catch { setLessons([]) }
    finally { setLoadingLessons(false) }
  }

  const selectSkill = skill => {
    setSelected(skill)
    setActiveTab('lessons')
    fetchLessons(skill.skill_id)
  }

  if (loadingReport) return (
    <>
      <Navbar />
      <div className="flex items-center justify-center min-h-[60vh] text-gray-500">
        Loading your learning plan...
      </div>
    </>
  )

  const gapSkills = [...(report?.missing_skills || []), ...(report?.gap_skills || [])]
  const doneCount = lessons.filter(l => l.status === 'done').length
  const resources = selected ? getResources(selected.skill_name) : null

  return (
    <>
      <Navbar />
      <div className="flex h-[calc(100vh-56px)]">

        {/* ── Sidebar ── */}
        <div className="w-64 bg-[#161b22] border-r border-white/7 flex flex-col p-4 overflow-y-auto shrink-0">
          <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-1">
            Gap Skills
          </div>
          <div className="text-xs text-gray-600 mb-4">Select a skill to learn</div>

          <div className="flex flex-col gap-1.5 mb-6">
            {gapSkills.length === 0 ? (
              <div className="text-center py-6">
                <div className="text-2xl mb-2">🎉</div>
                <div className="text-xs text-gray-500">No skill gaps!</div>
              </div>
            ) : gapSkills.map(skill => (
              <div key={skill.skill_id} onClick={() => selectSkill(skill)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer
                            transition-colors border
                  ${selected?.skill_id === skill.skill_id
                    ? 'bg-blue-500/10 border-blue-500/25'
                    : 'bg-transparent border-transparent hover:bg-white/4 hover:border-white/7'}`}>
                <div>
                  <div className="text-xs font-semibold text-white">{skill.skill_name}</div>
                  <div className="text-[10px] text-gray-600 mt-0.5">
                    {skill.status === 'missing'
                      ? 'Not started'
                      : `${skill.student_level} → ${skill.required_level}`}
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium
                  ${skill.status === 'missing'
                    ? 'bg-red-500/12 text-red-400 border-red-500/20'
                    : 'bg-yellow-500/12 text-yellow-400 border-yellow-500/20'}`}>
                  {skill.status === 'missing' ? 'New' : 'Gap'}
                </span>
              </div>
            ))}
          </div>

          {report?.met_skills?.length > 0 && (
            <div className="border-t border-white/7 pt-4">
              <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider mb-3">
                Completed ✓
              </div>
              {report.met_skills.map(s => (
                <div key={s.skill_id} className="flex items-center gap-2 px-2 py-1.5 text-xs text-gray-500">
                  <span className="text-green-400 font-bold">✓</span> {s.skill_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Main Content ── */}
        <div className="flex-1 overflow-y-auto p-8">
          {!selected ? (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
              <div className="text-4xl mb-4">📚</div>
              <div className="text-lg font-semibold text-white mb-2">Select a skill to start</div>
              <div className="text-sm text-gray-500">Choose a skill from the left to see your lessons</div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-start justify-between mb-4 fade-in-up">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight mb-1">
                    {selected.skill_name}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {selected.status === 'missing'
                      ? `Target level: ${selected.required_level}`
                      : `${selected.student_level} → ${selected.required_level}`}
                  </p>
                </div>
                {lessons.length > 0 && activeTab === 'lessons' && (
                  <div className="text-right">
                    <div className="text-xl font-bold font-mono text-blue-400">
                      {doneCount}/{lessons.length}
                    </div>
                    <div className="text-[10px] text-gray-600">completed</div>
                  </div>
                )}
              </div>

              {/* Progress bar (lessons tab only) */}
              {lessons.length > 0 && activeTab === 'lessons' && (
                <div className="h-1 bg-[#21262d] rounded-full mb-5 overflow-hidden fade-in-up">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all"
                    style={{ width: `${(doneCount / lessons.length) * 100}%` }} />
                </div>
              )}

              {/* ── Tabs ── */}
              <div className="flex gap-1 mb-6 bg-[#161b22] p-1 rounded-lg w-fit fade-in-up">
                <button
                  onClick={() => setActiveTab('lessons')}
                  className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer
                    ${activeTab === 'lessons'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white bg-transparent'}`}>
                  📖 Micro Lessons
                </button>
                <button
                  onClick={() => setActiveTab('resources')}
                  className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer
                    ${activeTab === 'resources'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white bg-transparent'}`}>
                  🔗 Resources
                </button>
              </div>

              {/* ── LESSONS TAB ── */}
              {activeTab === 'lessons' && (
                <>
                  {loadingLessons ? (
                    <div className="text-center py-10 text-gray-500 text-sm">Loading lessons...</div>
                  ) : lessons.length === 0 ? (
                    <div className="bg-[#1c2128] border border-white/8 rounded-xl p-10 text-center fade-in-up">
                      <div className="text-3xl mb-3">📝</div>
                      <div className="text-sm font-semibold text-white mb-2">
                        No lessons yet for {selected.skill_name}
                      </div>
                      <div className="text-xs text-gray-500 mb-5">
                        Lessons will be added by admin soon.
                      </div>
                      <button
                        onClick={() => setActiveTab('resources')}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-semibold
                                   px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer">
                        Browse Free Resources Instead →
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 xl:grid-cols-3 gap-4 fade-in-up">
                      {lessons.map((lesson, i) => (
                        <div key={lesson.id}
                          className={`rounded-xl border p-5 transition-colors
                            ${lesson.status === 'done'
                              ? 'bg-green-500/4 border-green-500/20'
                              : 'bg-[#1c2128] border-white/7 hover:border-white/14'}`}
                          style={{ animationDelay: `${i * 0.05}s` }}>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] text-gray-600 uppercase tracking-wider font-semibold">
                              Day {lesson.day_number}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border
                              ${lesson.status === 'done'
                                ? 'bg-green-500/12 text-green-400 border-green-500/20'
                                : 'bg-white/4 text-gray-600 border-white/8'}`}>
                              {lesson.status === 'done' ? '✓ Done' : 'Not started'}
                            </span>
                          </div>
                          <div className="text-[14px] font-semibold text-white leading-snug mb-4">
                            {lesson.title}
                          </div>
                          {lesson.quiz_score != null && (
                            <div className="text-xs text-gray-500 mb-3">
                              Score: <span className="text-blue-400 font-semibold">{lesson.quiz_score}%</span>
                            </div>
                          )}
                          <button onClick={() => navigate(`/lesson/${lesson.id}`)}
                            className={`w-full py-2 rounded-lg text-xs font-semibold
                                        transition-colors cursor-pointer
                              ${lesson.status === 'done'
                                ? 'border border-white/15 text-gray-400 hover:text-white hover:border-white/30 bg-transparent'
                                : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
                            {lesson.status === 'done' ? 'Review' : 'Start Lesson →'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* ── RESOURCES TAB ── */}
              {activeTab === 'resources' && resources && (
                <div className="flex flex-col gap-6 fade-in-up">

                  {/* Video Resources */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-base">🎥</span>
                      <h3 className="text-sm font-semibold text-white">Video Courses</h3>
                      <span className="text-[10px] text-gray-600 bg-[#21262d] px-2 py-0.5 rounded-full">
                        {resources.videos.length} videos
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      {resources.videos.map((v, i) => (
                        <a key={i} href={v.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-[#1c2128]
                                     border border-white/7 rounded-xl hover:border-red-500/30
                                     hover:bg-red-500/4 transition-colors group no-underline">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-red-500/15 border border-red-500/20
                                            flex items-center justify-center text-base shrink-0">
                              ▶
                            </div>
                            <div>
                              <div className="text-sm font-medium text-white group-hover:text-red-400 transition-colors">
                                {v.title}
                              </div>
                              <div className="text-[11px] text-gray-600 mt-0.5">⏱ {v.duration}</div>
                            </div>
                          </div>
                          <span className="text-xs text-gray-600 group-hover:text-red-400 transition-colors shrink-0 ml-4">
                            Watch →
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Article Resources */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-base">📄</span>
                      <h3 className="text-sm font-semibold text-white">Articles & Docs</h3>
                      <span className="text-[10px] text-gray-600 bg-[#21262d] px-2 py-0.5 rounded-full">
                        {resources.articles.length} links
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      {resources.articles.map((a, i) => (
                        <a key={i} href={a.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-[#1c2128]
                                     border border-white/7 rounded-xl hover:border-blue-500/30
                                     hover:bg-blue-500/4 transition-colors group no-underline">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/20
                                            flex items-center justify-center text-base shrink-0">
                              📄
                            </div>
                            <div className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                              {a.title}
                            </div>
                          </div>
                          <span className="text-xs text-gray-600 group-hover:text-blue-400 transition-colors shrink-0 ml-4">
                            Read →
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Tip box */}
                  <div className="bg-yellow-500/5 border border-yellow-500/15 rounded-xl p-4">
                    <div className="text-xs text-yellow-400 font-semibold mb-1">💡 Study Tip</div>
                    <div className="text-xs text-gray-400 leading-relaxed">
                      Watch the video first to build intuition, then read the docs/articles to solidify concepts.
                      Practice on the platform linked above for best results.
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
