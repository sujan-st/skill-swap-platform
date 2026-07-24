import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchSessions = createAsyncThunk('sessions/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/sessions');
    return res.data.sessions;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch sessions');
  }
});

export const bookNewSession = createAsyncThunk('sessions/book', async (sessionData, { rejectWithValue }) => {
  try {
    const res = await api.post('/sessions', sessionData);
    return res.data.session;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to book session');
  }
});

const sessionSlice = createSlice({
  name: 'sessions',
  initialState: {
    sessions: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSessions.pending, (state) => { state.loading = true; })
      .addCase(fetchSessions.fulfilled, (state, action) => {
        state.loading = false;
        state.sessions = action.payload;
      })
      .addCase(bookNewSession.fulfilled, (state, action) => {
        state.sessions.unshift(action.payload);
      });
  }
});

export default sessionSlice.reducer;
