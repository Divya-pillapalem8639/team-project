import api from './axiosInstance'
export const getAllRoles      = ()       => api.get('/roles')
export const getRoleSkills    = (id)     => api.get(`/roles/${id}/skills`)
export const setStudentGoal   = (goal_id)=> api.put('/roles/set-goal', { goal_id })
export const saveStudentSkills= (skills) => api.post('/skills/my-skills', { skills })
export const getStudentSkills = ()       => api.get('/skills/my-skills')