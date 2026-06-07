const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('token');

const apiCall = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (getToken()) {
    headers.Authorization = `Bearer ${getToken()}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API error');
  }

  return response.json();
};

export const auth = {
  register: (name, email, password) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email, password) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  createUser: (name, email, password, role) =>
    apiCall('/auth/create-user', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role }),
    }),
};

export const tickets = {
  create: (title, description, priority) =>
    apiCall('/tickets', {
      method: 'POST',
      body: JSON.stringify({ title, description, priority }),
    }),
  list: () => apiCall('/tickets'),
  getById: (id) => apiCall(`/tickets/${id}`),
  update: (id, data) =>
    apiCall(`/tickets/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
  delete: (id) =>
    apiCall(`/tickets/${id}`, {
      method: 'DELETE',
    }),
};

export const reports = {
  getSummary: () => apiCall('/reports/summary'),
  getByPriority: () => apiCall('/reports/by-priority'),
  getMetrics: () => apiCall('/reports/metrics'),
};
