import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import matchReducer from './matchSlice';
import connectionReducer from './connectionSlice';
import sessionReducer from './sessionSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    matches: matchReducer,
    connections: connectionReducer,
    sessions: sessionReducer
  }
});
