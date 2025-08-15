// Configuración de la API
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  login: `${API_BASE_URL}/login`,
  register: `${API_BASE_URL}/register`,
  logout: `${API_BASE_URL}/logout`,
  user: `${API_BASE_URL}/user`,
  
  // Menu endpoints
  menu: `${API_BASE_URL}/menu`,
  productos: `${API_BASE_URL}/productos`,
  
  // Orders endpoints
  orders: `${API_BASE_URL}/orders`,
  
  // Events endpoints
  events: `${API_BASE_URL}/events`,
  
  // Comments endpoints
  comments: `${API_BASE_URL}/comments`,
  
  // Contact endpoints
  contact: `${API_BASE_URL}/contact`,
};

export default API_BASE_URL;
