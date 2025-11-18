import axios from 'axios';

const API_URL = 'https://server-cms-avst.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
});


export const getProjects = () => api.get('/projects');
export const addProject = (projectData) => api.post('/projects', projectData);

export const getClients = () => api.get('/clients');
export const addClient = (clientData) => api.post('/clients', clientData);

export const getContacts = () => api.get('/contact');


export const getSubscriptions = () => api.get('/subscribe');


export default api;