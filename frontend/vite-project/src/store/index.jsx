import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import eventsReducer from './slices/eventsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    events: eventsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['events/create/fulfilled', 'events/update/fulfilled'],
      },
    }),
});

export default store;
