import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchMatches = createAsyncThunk('matches/fetchMatches', async (params, { rejectWithValue }) => {
  try {
    const res = await api.get('/matches', { params });
    return res.data.matches;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch matches');
  }
});

export const fetchRecommended = createAsyncThunk('matches/fetchRecommended', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/matches/recommended');
    return res.data.matches;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch recommended');
  }
});

const matchSlice = createSlice({
  name: 'matches',
  initialState: {
    matches: [],
    recommended: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => { state.loading = true; })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.loading = false;
        state.matches = action.payload;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchRecommended.fulfilled, (state, action) => {
        state.recommended = action.payload;
      });
  }
});

export default matchSlice.reducer;
