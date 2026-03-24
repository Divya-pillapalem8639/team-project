import api from './axiosInstance'
export const getGapReport = () => api.get('/gap/report')