import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getHealth = () => API.get('/health');

export const getScreenings = () => API.get('/screenings');
export const getScreeningById = (id) => API.get(`/screenings/${id}`);
export const createScreening = (data) => API.post('/screenings', data);

export const getCandidates = (params) => API.get('/candidates', { params });
export const getCandidateById = (id) => API.get(`/candidates/${id}`);
export const updateCandidateStatus = (id, status) => API.patch(`/candidates/${id}/status`, { status });

export const uploadAndAnalyze = (formData) =>
  API.post('/resumes/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

export const getAnalytics = () => API.get('/analytics');

export default API;
