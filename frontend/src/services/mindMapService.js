import api from './api';

const mindMapService = {
  // Get all mind maps for user
  getMindMaps: async (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.keys(params).forEach(key => {
      if (params[key]) {
        searchParams.append(key, params[key]);
      }
    });
    
    const response = await api.get(`/mindmaps?${searchParams.toString()}`);
    return response.data;
  },

  // Get single mind map
  getMindMap: async (id) => {
    const response = await api.get(`/mindmaps/${id}`);
    return response.data;
  },

  // Create mind map
  createMindMap: async (mindMapData) => {
    const response = await api.post('/mindmaps', mindMapData);
    return response.data;
  },

  // Update mind map
  updateMindMap: async (id, data) => {
    const response = await api.put(`/mindmaps/${id}`, data);
    return response.data;
  },

  // Delete mind map
  deleteMindMap: async (id) => {
    const response = await api.delete(`/mindmaps/${id}`);
    return response.data;
  },

  // Duplicate mind map
  duplicateMindMap: async (id) => {
    const response = await api.post(`/mindmaps/${id}/duplicate`);
    return response.data;
  },

  // Get public mind maps
  getPublicMindMaps: async (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.keys(params).forEach(key => {
      if (params[key]) {
        searchParams.append(key, params[key]);
      }
    });
    
    const response = await api.get(`/mindmaps/public?${searchParams.toString()}`);
    return response.data;
  },
};

export default mindMapService;