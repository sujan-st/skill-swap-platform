import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axios';

export const fetchConnections = createAsyncThunk('connections/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/connections');
    return res.data.connections;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch connections');
  }
});

export const sendConnectionRequest = createAsyncThunk('connections/send', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/connections/request', data);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to send request');
  }
});

export const acceptConnection = createAsyncThunk('connections/accept', async (id, { rejectWithValue }) => {
  try {
    const res = await api.put(`/connections/${id}/accept`);
    return { id, connection: res.data.connection };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to accept');
  }
});

const connectionSlice = createSlice({
  name: 'connections',
  initialState: {
    connections: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConnections.pending, (state) => { state.loading = true; })
      .addCase(fetchConnections.fulfilled, (state, action) => {
        state.loading = false;
        state.connections = action.payload;
      })
      .addCase(acceptConnection.fulfilled, (state, action) => {
        const index = state.connections.findIndex(c => c._id === action.payload.id);
        if (index > -1) {
          state.connections[index].status = 'accepted';
        }
      });
  }
});

export default connectionSlice.reducer;
