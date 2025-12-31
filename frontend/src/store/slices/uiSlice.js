import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: false,
  theme: 'light',
  selectedTool: 'select',
  showContextMenu: false,
  contextMenuPosition: { x: 0, y: 0 },
  contextMenuTarget: null,
  showNodeEditor: false,
  selectedNode: null,
  showConnectionEditor: false,
  selectedConnection: null,
  canvasSettings: {
    zoom: 1,
    panX: 0,
    panY: 0,
    gridVisible: true,
    snapToGrid: false,
  },
  shortcuts: {
    'ctrl+s': 'save',
    'ctrl+z': 'undo',
    'ctrl+y': 'redo',
    'delete': 'delete',
    'escape': 'deselect',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setSelectedTool: (state, action) => {
      state.selectedTool = action.payload;
    },
    showContextMenu: (state, action) => {
      state.showContextMenu = true;
      state.contextMenuPosition = action.payload.position;
      state.contextMenuTarget = action.payload.target;
    },
    hideContextMenu: (state) => {
      state.showContextMenu = false;
      state.contextMenuPosition = { x: 0, y: 0 };
      state.contextMenuTarget = null;
    },
    showNodeEditor: (state, action) => {
      state.showNodeEditor = true;
      state.selectedNode = action.payload;
    },
    hideNodeEditor: (state) => {
      state.showNodeEditor = false;
      state.selectedNode = null;
    },
    showConnectionEditor: (state, action) => {
      state.showConnectionEditor = true;
      state.selectedConnection = action.payload;
    },
    hideConnectionEditor: (state) => {
      state.showConnectionEditor = false;
      state.selectedConnection = null;
    },
    updateCanvasSettings: (state, action) => {
      state.canvasSettings = { ...state.canvasSettings, ...action.payload };
    },
    setZoom: (state, action) => {
      state.canvasSettings.zoom = Math.max(0.1, Math.min(3, action.payload));
    },
    setPan: (state, action) => {
      state.canvasSettings.panX = action.payload.x;
      state.canvasSettings.panY = action.payload.y;
    },
    resetCanvasSettings: (state) => {
      state.canvasSettings = {
        zoom: 1,
        panX: 0,
        panY: 0,
        gridVisible: true,
        snapToGrid: false,
      };
    },
    toggleGrid: (state) => {
      state.canvasSettings.gridVisible = !state.canvasSettings.gridVisible;
    },
    toggleSnapToGrid: (state) => {
      state.canvasSettings.snapToGrid = !state.canvasSettings.snapToGrid;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setSelectedTool,
  showContextMenu,
  hideContextMenu,
  showNodeEditor,
  hideNodeEditor,
  showConnectionEditor,
  hideConnectionEditor,
  updateCanvasSettings,
  setZoom,
  setPan,
  resetCanvasSettings,
  toggleGrid,
  toggleSnapToGrid,
} = uiSlice.actions;

export default uiSlice.reducer;