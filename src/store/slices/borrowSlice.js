import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';
import toast from 'react-hot-toast';

export const fetchActiveBorrows = createAsyncThunk(
  'borrow/fetchActive',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.ACTIVE_BORROWS);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.msg || 'Failed to fetch active borrows'
      );
    }
  }
);

export const fetchBorrowHistory = createAsyncThunk(
  'borrow/fetchHistory',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.BORROW_HISTORY);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.msg || 'Failed to fetch borrow history'
      );
    }
  }
);

export const borrowBook = createAsyncThunk(
  'borrow/borrowBook',
  async (bookId, { rejectWithValue }) => {
    try {
      const { data } = await api.post(ENDPOINTS.BORROW(bookId));
      toast.success(data.msg || 'Book borrowed successfully');
      return data.data;
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to borrow book');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

export const returnBook = createAsyncThunk(
  'borrow/returnBook',
  async (borrowId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(ENDPOINTS.RETURN(borrowId));
      toast.success(data.msg || 'Book returned successfully');
      return data.data;
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to return book');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

export const fetchOverdueBorrows = createAsyncThunk(
  'borrow/fetchOverdue',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.OVERDUE_BORROWS);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.msg || 'Failed to fetch overdue borrows'
      );
    }
  }
);

export const payBorrowFine = createAsyncThunk(
  'borrow/payFine',
  async (borrowId, { rejectWithValue }) => {
    try {
      const { data } = await api.put(ENDPOINTS.PAY_FINE(borrowId));
      toast.success(data.msg || 'Fine marked as paid');
      return { borrowId, ...data.data };
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Could not record payment');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

const borrowSlice = createSlice({
  name: 'borrow',
  initialState: {
    activeBorrows: [],
    stats: { totalActive: 0, overdueCount: 0 },
    history: [],
    historyStats: null,
    historyLoading: false,
    historyError: null,
    overdue: [],
    overdueCount: 0,
    overdueTotalFine: 0,
    overdueLoading: false,
    overdueError: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchActiveBorrows.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchActiveBorrows.fulfilled, (state, action) => {
        state.isLoading = false;
        state.activeBorrows = action.payload.data;
        state.stats = action.payload.stats;
      })
      .addCase(fetchActiveBorrows.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(borrowBook.fulfilled, () => {})
      .addCase(returnBook.fulfilled, () => {})
      .addCase(fetchBorrowHistory.pending, (state) => {
        state.historyLoading = true;
        state.historyError = null;
      })
      .addCase(fetchBorrowHistory.fulfilled, (state, action) => {
        state.historyLoading = false;
        state.history = action.payload.data;
        state.historyStats = action.payload.stats;
      })
      .addCase(fetchBorrowHistory.rejected, (state, action) => {
        state.historyLoading = false;
        state.historyError = action.payload;
      })
      .addCase(fetchOverdueBorrows.pending, (state) => {
        state.overdueLoading = true;
        state.overdueError = null;
      })
      .addCase(fetchOverdueBorrows.fulfilled, (state, action) => {
        state.overdueLoading = false;
        state.overdue = action.payload.data;
        state.overdueCount = action.payload.count;
        state.overdueTotalFine = action.payload.totalFine;
      })
      .addCase(fetchOverdueBorrows.rejected, (state, action) => {
        state.overdueLoading = false;
        state.overdueError = action.payload;
      })
      .addCase(payBorrowFine.fulfilled, (state, action) => {
        const id = action.payload._id;
        const idx = state.overdue.findIndex((b) => b._id === id);
        if (idx !== -1) {
          state.overdue[idx] = {
            ...state.overdue[idx],
            finePaid: true,
          };
        }
      });
  },
});

export const { clearError } = borrowSlice.actions;
export default borrowSlice.reducer;