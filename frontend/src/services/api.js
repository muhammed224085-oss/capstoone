import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // For session support
});

// Confession API functions
export const confessionAPI = {
  // Get all confessions with optional filtering
  getConfessions: async (category = '', search = '') => {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') {
        params.append('category', category);
      }
      if (search.trim()) {
        params.append('search', search.trim());
      }
      
      const response = await api.get(`/confessions?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching confessions:', error);
      throw error.response?.data || { message: 'Failed to fetch confessions' };
    }
  },

  // Create a new confession
  createConfession: async (confessionData) => {
    try {
      const response = await api.post('/confessions', confessionData);
      return response.data;
    } catch (error) {
      console.error('Error creating confession:', error);
      throw error.response?.data || { message: 'Failed to create confession' };
    }
  },

  // Upvote a confession
  upvoteConfession: async (confessionId) => {
    try {
      const response = await api.patch(`/confessions/${confessionId}/upvote`);
      return response.data;
    } catch (error) {
      console.error('Error upvoting confession:', error);
      throw error.response?.data || { message: 'Failed to upvote confession' };
    }
  },

  // Delete a confession (admin function)
  deleteConfession: async (confessionId) => {
    try {
      const response = await api.delete(`/confessions/${confessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting confession:', error);
      throw error.response?.data || { message: 'Failed to delete confession' };
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error.response?.data || { message: 'Health check failed' };
    }
  }
};

export default api;