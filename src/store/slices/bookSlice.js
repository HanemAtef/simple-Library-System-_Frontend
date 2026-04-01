// src/store/slices/bookSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import { ENDPOINTS } from '../../api/endpoints';
import toast from 'react-hot-toast';


export const fetchBooks = createAsyncThunk(
  'books/fetchAll',
  async (params = {}, { rejectWithValue }) => {
    try {
      const { page = 1, limit = 100 } = params;
      const { data } = await api.get(ENDPOINTS.BOOKS, { params: { page, limit } });
      return {
        books: data.data,
        pagination: data.pagination ?? null,
      };
    } catch (error) {
      const msg =
        error.response?.data?.msg ||
        error.response?.data?.message ||
        'Failed to fetch books';
      return rejectWithValue(msg);
    }
  }
);

export const fetchBooksPagination = createAsyncThunk(
  'books/fetchPagination',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.BOOKS, {
        params: { page: 1, limit: 1 },
      });
      return data.pagination ?? null;
    } catch (error) {
      const msg =
        error.response?.data?.msg ||
        error.response?.data?.message ||
        'Failed to fetch stats';
      return rejectWithValue(msg);
    }
  }
);

export const fetchBookById = createAsyncThunk(
  'books/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.get(ENDPOINTS.BOOK_DETAILS(id));
      return data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.msg ||
          error.response?.data?.message ||
          'Book not found'
      );
    }
  }
);

export const createBook = createAsyncThunk(
  'books/create',
  async (bookData, { rejectWithValue }) => {
    try {
      const { data } = await api.post(ENDPOINTS.CREATE_BOOK, bookData);
      toast.success('Book created successfully');
      return data.data;
    } catch (error) {
      toast.error(
        error.response?.data?.msg ||
          error.response?.data?.message ||
          'Failed to create book'
      );
      return rejectWithValue(
        error.response?.data?.msg || error.response?.data?.message
      );
    }
  }
);

export const updateBook = createAsyncThunk(
  'books/update',
  async ({ id, bookData }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(ENDPOINTS.UPDATE_BOOK(id), bookData);
      toast.success('Book updated successfully');
      return data.data;
    } catch (error) {
      toast.error(
        error.response?.data?.msg ||
          error.response?.data?.message ||
          'Failed to update book'
      );
      return rejectWithValue(
        error.response?.data?.msg || error.response?.data?.message
      );
    }
  }
);

export const deleteBook = createAsyncThunk(
  'books/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(ENDPOINTS.DELETE_BOOK(id));
      toast.success('Book deleted successfully');
      return id;
    } catch (error) {
      toast.error(
        error.response?.data?.msg ||
          error.response?.data?.message ||
          'Failed to delete book'
      );
      return rejectWithValue(
        error.response?.data?.msg || error.response?.data?.message
      );
    }
  }
);

// ============= Slice =============
const bookSlice = createSlice({
  name: 'books',
  initialState: {
    books: [],
    pagination: null,
    paginationLoading: false,
    currentBook: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    clearCurrentBook: (state) => {
      state.currentBook = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Books
      .addCase(fetchBooks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.books = action.payload.books;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchBooksPagination.pending, (state) => {
        state.paginationLoading = true;
      })
      .addCase(fetchBooksPagination.fulfilled, (state, action) => {
        state.paginationLoading = false;
        state.pagination = action.payload;
      })
      .addCase(fetchBooksPagination.rejected, (state) => {
        state.paginationLoading = false;
      })
      // Fetch Book By ID
      .addCase(fetchBookById.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBook = action.payload;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Create Book
      .addCase(createBook.fulfilled, (state, action) => {
        state.books.push(action.payload);
      })
      // Update Book
      .addCase(updateBook.fulfilled, (state, action) => {
        const index = state.books.findIndex(b => b._id === action.payload._id);
        if (index !== -1) state.books[index] = action.payload;
        if (state.currentBook?._id === action.payload._id) {
          state.currentBook = action.payload;
        }
      })
      // Delete Book
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.books = state.books.filter(b => b._id !== action.payload);
        if (state.currentBook?._id === action.payload) {
          state.currentBook = null;
        }
      });
  },
});

export const { clearCurrentBook, clearError } = bookSlice.actions;
export default bookSlice.reducer;