import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const loginUser = (email, password) => api.post('/api/auth/login', { email, password });
export const signupUser = (name, email, password) => api.post('/api/auth/signup', { name, email, password });
export const googleAuth = (idToken) => api.post('/api/auth/google', { idToken });
export const forgotPassword = (email) => api.post('/api/auth/forgot-password', { email });
export const verifyOTP = (email, otp) => api.post('/api/auth/verify-otp', { email, otp });
export const resetPassword = (newPassword, confirmPassword, resetToken) =>
  api.post('/api/auth/reset-password', { newPassword, confirmPassword, resetToken });
export const superAdminLogin = (password) => api.post('/api/super-admin/login', { password });
export const superAdminVerifyOTP = (otp) => api.post('/api/super-admin/verify-otp', { otp });
export const getSuperAdminMaskedEmail = () => api.get('/api/super-admin/masked-email');
export const getAllUsers = () => api.get('/api/users');
export const updateUserStatus = (userId, status) => api.put(`/api/users/${userId}/status`, { status });
export const updateUserRole = (userId, role) => api.put(`/api/users/${userId}/role`, { role });
export const assignTask = (data) => api.post('/api/tasks', data);
export const getTasks = () => api.get('/api/tasks');
export const getMyTasks = () => api.get('/api/tasks/my');
export const updateTaskStatus = (taskId, status) => api.put(`/api/tasks/${taskId}`, { status });

export default api;
