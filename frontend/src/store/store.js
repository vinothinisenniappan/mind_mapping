import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import mindMapSlice from './slices/mindMapSlice';
import uiSlice from './slices/uiSlice';

const store = configureStore({
  reducer: {
    auth: authSlice,
    mindMap: mindMapSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store;