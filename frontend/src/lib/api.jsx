import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';
const API = axios.create({ baseURL: `${BACKEND_URL}/api` });

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('admin_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

API.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('admin_token');
            if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
                window.location.href = '/admin/login';
            }
        }
        return Promise.reject(err);
    }
);

export const authAPI = {
    login: (data) => API.post('/auth/login', data),
    verify: () => API.get('/auth/verify'),
    seed: () => API.post('/auth/seed'),
};

export const profileAPI = {
    get: () => API.get('/profile'),
    update: (data) => API.put('/profile', data),
};

export const facilitiesAPI = {
    list: () => API.get('/facilities'),
    create: (data) => API.post('/facilities', data),
    update: (id, data) => API.put(`/facilities/${id}`, data),
    delete: (id) => API.delete(`/facilities/${id}`),
};

export const staffAPI = {
    list: () => API.get('/staff'),
    create: (data) => API.post('/staff', data),
    update: (id, data) => API.put(`/staff/${id}`, data),
    delete: (id) => API.delete(`/staff/${id}`),
};

export const galleryAPI = {
    list: () => API.get('/gallery'),
    create: (data) => API.post('/gallery', data),
    delete: (id) => API.delete(`/gallery/${id}`),
};

export const activitiesAPI = {
    list: () => API.get('/activities'),
    create: (data) => API.post('/activities', data),
    update: (id, data) => API.put(`/activities/${id}`, data),
    delete: (id) => API.delete(`/activities/${id}`),
};

export const statsAPI = {
    get: () => API.get('/stats'),
};

export const uploadAPI = {
    upload: (data) => API.post('/upload', data),
};

export const seedAPI = {
    seed: () => API.post('/seed'),
};

export default API;
