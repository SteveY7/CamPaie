import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Intercepteur pour ajouter le token JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  profile: () => api.get('/auth/profile'),
};

export const companyService = {
  list: () => api.get('/companies'),
  get: (id) => api.get(`/companies/${id}`),
  create: (data) => api.post('/companies', data),
  update: (id, data) => api.put(`/companies/${id}`, data),
  delete: (id) => api.delete(`/companies/${id}`),
};

export const employeeService = {
  list: (companyId) => api.get(`/employees/${companyId}`),
  get: (companyId, id) => api.get(`/employees/${companyId}/${id}`),
  create: (companyId, data) => api.post(`/employees/${companyId}`, data),
  update: (companyId, id, data) => api.put(`/employees/${companyId}/${id}`, data),
  delete: (companyId, id) => api.delete(`/employees/${companyId}/${id}`),
};

export const payrollService = {
  list: (companyId, filters = {}) => 
    api.get(`/payroll/${companyId}`, { params: filters }),
  get: (companyId, id) => api.get(`/payroll/${companyId}/${id}`),
  create: (companyId, data) => api.post(`/payroll/${companyId}`, data),
  validate: (companyId, id) => api.put(`/payroll/${companyId}/${id}/validate`),
  delete: (companyId, id) => api.delete(`/payroll/${companyId}/${id}`),
};

export const paymentService = {
  list: (companyId, filters = {}) => 
    api.get(`/payments/${companyId}`, { params: filters }),
  get: (companyId, id) => api.get(`/payments/${companyId}/${id}`),
  create: (companyId, data) => api.post(`/payments/${companyId}`, data),
  updateStatus: (companyId, id, data) => 
    api.put(`/payments/${companyId}/${id}/status`, data),
  delete: (companyId, id) => api.delete(`/payments/${companyId}/${id}`),
};

export const settingsService = {
  getPayrollSettings: (companyId) => 
    api.get(`/settings/${companyId}/payroll`),
  updatePayrollSettings: (companyId, data) => 
    api.put(`/settings/${companyId}/payroll`, data),
  getPaymentSettings: (companyId) => 
    api.get(`/settings/${companyId}/payment`),
  updatePaymentSettings: (companyId, data) => 
    api.put(`/settings/${companyId}/payment`, data),
};

export default api;
