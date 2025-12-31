import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import mindMapService from '../../services/mindMapService';
import { toast } from 'react-hot-toast';

// Async thunks
export const fetchMindMaps = createAsyncThunk(
  'mindMap/fetchMindMaps',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await mindMapService.getMindMaps(params);
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch mind maps';
      return rejectWithValue(message);
    }
  }
);

export const fetchMindMap = createAsyncThunk(
  'mindMap/fetchMindMap',
  async (id, { rejectWithValue }) => {
    try {
      const response = await mindMapService.getMindMap(id);
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch mind map';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const createMindMap = createAsyncThunk(
  'mindMap/createMindMap',
  async (mindMapData, { rejectWithValue }) => {
    try {
      const response = await mindMapService.createMindMap(mindMapData);
      toast.success('Mind map created successfully!');
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create mind map';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const updateMindMap = createAsyncThunk(
  'mindMap/updateMindMap',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await mindMapService.updateMindMap(id, data);
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update mind map';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const deleteMindMap = createAsyncThunk(
  'mindMap/deleteMindMap',
  async (id, { rejectWithValue }) => {
    try {
      await mindMapService.deleteMindMap(id);
      toast.success('Mind map deleted successfully!');
      return id;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete mind map';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const duplicateMindMap = createAsyncThunk(
  'mindMap/duplicateMindMap',
  async (id, { rejectWithValue }) => {
    try {
      const response = await mindMapService.duplicateMindMap(id);
      toast.success('Mind map duplicated successfully!');
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to duplicate mind map';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const fetchPublicMindMaps = createAsyncThunk(
  'mindMap/fetchPublicMindMaps',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await mindMapService.getPublicMindMaps(params);
      return response;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch public mind maps';
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  mindMaps: [],
  currentMindMap: null,
  publicMindMaps: [],
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    hasNext: false,
    hasPrev: false,
  },
  publicPagination: {
    current: 1,
    pages: 1,
    total: 0,
    hasNext: false,
    hasPrev: false,
  },
  loading: false,
  saving: false,
  error: null,
  searchQuery: '',
  sortBy: 'lastModified',
  sortOrder: 'desc',
};

const mindMapSlice = createSlice({
  name: 'mindMap',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentMindMap: (state, action) => {
      state.currentMindMap = action.payload;
    },
    updateCurrentMindMapLocal: (state, action) => {
      if (state.currentMindMap) {
        state.currentMindMap = { ...state.currentMindMap, ...action.payload };
      }
    },
    addNode: (state, action) => {
      if (state.currentMindMap) {
        state.currentMindMap.nodes.push(action.payload);
      }
    },
    updateNode: (state, action) => {
      if (state.currentMindMap) {
        const index = state.currentMindMap.nodes.findIndex(node => node.id === action.payload.id);
        if (index !== -1) {
          state.currentMindMap.nodes[index] = { ...state.currentMindMap.nodes[index], ...action.payload };
        }
      }
    },
    deleteNode: (state, action) => {
      if (state.currentMindMap) {
        state.currentMindMap.nodes = state.currentMindMap.nodes.filter(node => node.id !== action.payload);
        // Also remove connections involving this node
        state.currentMindMap.connections = state.currentMindMap.connections.filter(
          conn => conn.source !== action.payload && conn.target !== action.payload
        );
      }
    },
    addConnection: (state, action) => {
      if (state.currentMindMap) {
        state.currentMindMap.connections.push(action.payload);
      }
    },
    updateConnection: (state, action) => {
      if (state.currentMindMap) {
        const index = state.currentMindMap.connections.findIndex(conn => conn.id === action.payload.id);
        if (index !== -1) {
          state.currentMindMap.connections[index] = { ...state.currentMindMap.connections[index], ...action.payload };
        }
      }
    },
    deleteConnection: (state, action) => {
      if (state.currentMindMap) {
        state.currentMindMap.connections = state.currentMindMap.connections.filter(conn => conn.id !== action.payload);
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    clearCurrentMindMap: (state) => {
      state.currentMindMap = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Mind Maps
      .addCase(fetchMindMaps.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMindMaps.fulfilled, (state, action) => {
        state.loading = false;
        state.mindMaps = action.payload.mindmaps;
        state.pagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchMindMaps.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Mind Map
      .addCase(fetchMindMap.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMindMap.fulfilled, (state, action) => {
        state.loading = false;
        state.currentMindMap = action.payload;
        state.error = null;
      })
      .addCase(fetchMindMap.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Mind Map
      .addCase(createMindMap.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(createMindMap.fulfilled, (state, action) => {
        state.saving = false;
        state.mindMaps.unshift(action.payload.mindmap);
        state.currentMindMap = action.payload.mindmap;
        state.error = null;
      })
      .addCase(createMindMap.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      // Update Mind Map
      .addCase(updateMindMap.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(updateMindMap.fulfilled, (state, action) => {
        state.saving = false;
        state.currentMindMap = action.payload.mindmap;
        // Update in list if present
        const index = state.mindMaps.findIndex(mm => mm._id === action.payload.mindmap._id);
        if (index !== -1) {
          state.mindMaps[index] = action.payload.mindmap;
        }
        state.error = null;
      })
      .addCase(updateMindMap.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      // Delete Mind Map
      .addCase(deleteMindMap.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteMindMap.fulfilled, (state, action) => {
        state.loading = false;
        state.mindMaps = state.mindMaps.filter(mm => mm._id !== action.payload);
        if (state.currentMindMap && state.currentMindMap._id === action.payload) {
          state.currentMindMap = null;
        }
        state.error = null;
      })
      .addCase(deleteMindMap.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Duplicate Mind Map
      .addCase(duplicateMindMap.pending, (state) => {
        state.saving = true;
        state.error = null;
      })
      .addCase(duplicateMindMap.fulfilled, (state, action) => {
        state.saving = false;
        state.mindMaps.unshift(action.payload.mindmap);
        state.error = null;
      })
      .addCase(duplicateMindMap.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      })
      // Fetch Public Mind Maps
      .addCase(fetchPublicMindMaps.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPublicMindMaps.fulfilled, (state, action) => {
        state.loading = false;
        state.publicMindMaps = action.payload.mindmaps;
        state.publicPagination = action.payload.pagination;
        state.error = null;
      })
      .addCase(fetchPublicMindMaps.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  clearError,
  setCurrentMindMap,
  updateCurrentMindMapLocal,
  addNode,
  updateNode,
  deleteNode,
  addConnection,
  updateConnection,
  deleteConnection,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  clearCurrentMindMap,
} = mindMapSlice.actions;

export default mindMapSlice.reducer;