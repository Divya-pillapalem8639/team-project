import api from './axiosInstance'
export const getLessonsForSkill  = (skillId)  => api.get(`/lessons/skill/${skillId}`)
export const getLessonById       = (lessonId) => api.get(`/lessons/${lessonId}`)
export const markLessonComplete  = (lessonId, quiz_score) =>
  api.post(`/lessons/${lessonId}/complete`, { quiz_score })