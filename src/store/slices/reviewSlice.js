// src/store/slices/reviewSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';
import toast from 'react-hot-toast';


export const fetchBookReviews = createAsyncThunk(
  'reviews/fetchByBook',
  async (bookId, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.REVIEWS(bookId));
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.msg || 'Failed to fetch reviews');
    }
  }
);

export const addReview = createAsyncThunk(
  'reviews/add',
  async ({ bookId, rating, comment }, { rejectWithValue }) => {
    try {
      const { data } = await api.post(ENDPOINTS.REVIEWS(bookId), { rating, comment });
      toast.success(data.msg || 'Review added successfully');
      return data.data;
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to add review');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

export const updateReview = createAsyncThunk(
  'reviews/update',
  async ({ reviewId, rating, comment }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(ENDPOINTS.REVIEW_DETAILS(reviewId), { rating, comment });
      toast.success(data.msg || 'Review updated successfully');
      return data.data;
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to update review');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

export const deleteReview = createAsyncThunk(
  'reviews/delete',
  async (reviewId, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(ENDPOINTS.REVIEW_DETAILS(reviewId));
      toast.success(data.msg || 'Review deleted successfully');
      return reviewId;
    } catch (error) {
      toast.error(error.response?.data?.msg || 'Failed to delete review');
      return rejectWithValue(error.response?.data?.msg);
    }
  }
);

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    reviews: [],
    ratingStats: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    averageRating: 0,
    totalReviews: 0,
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
      // Fetch Book Reviews
      .addCase(fetchBookReviews.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBookReviews.fulfilled, (state, action) => {
        state.isLoading = false;
        state.reviews = action.payload.data;
        state.ratingStats = action.payload.ratingStats;
        state.averageRating = action.payload.averageRating;
        state.totalReviews = action.payload.count;
      })
      .addCase(fetchBookReviews.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Add Review
      .addCase(addReview.fulfilled, (state, action) => {
        state.reviews.unshift(action.payload);
        const rating = action.payload.rating;
        state.ratingStats[rating] = (state.ratingStats[rating] || 0) + 1;
        state.totalReviews += 1;
        const sum = Object.entries(state.ratingStats).reduce(
          (acc, [r, count]) => acc + r * count, 0
        );
        state.averageRating = sum / state.totalReviews;
      })
      // Update Review
      .addCase(updateReview.fulfilled, (state, action) => {
        const index = state.reviews.findIndex(r => r._id === action.payload._id);
        if (index !== -1) {
          const oldRating = state.reviews[index].rating;
          const newRating = action.payload.rating;
          state.ratingStats[oldRating]--;
          state.ratingStats[newRating]++;
          state.reviews[index] = action.payload;
          const sum = Object.entries(state.ratingStats).reduce(
            (acc, [r, count]) => acc + r * count, 0
          );
          state.averageRating = sum / state.totalReviews;
        }
      })
      // Delete Review
      .addCase(deleteReview.fulfilled, (state, action) => {
        const deletedReview = state.reviews.find(r => r._id === action.payload);
        if (deletedReview) {
          const rating = deletedReview.rating;
          state.ratingStats[rating]--;
          state.totalReviews--;
          state.reviews = state.reviews.filter(r => r._id !== action.payload);
          if (state.totalReviews > 0) {
            const sum = Object.entries(state.ratingStats).reduce(
              (acc, [r, count]) => acc + r * count, 0
            );
            state.averageRating = sum / state.totalReviews;
          } else {
            state.averageRating = 0;
          }
        }
      });
  },
});

export const { clearError } = reviewSlice.actions;
export default reviewSlice.reducer;