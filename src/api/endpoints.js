
export const ENDPOINTS = {
  // Auth
  LOGIN: '/users/login',
  REGISTER: '/users/register',
  CURRENT_USER: '/users/me',
  
  // Books
  BOOKS: '/books/all',
  BOOK_DETAILS: (id) => `/books/view/${id}`,
  BOOK_SEARCH: '/books/search',
  CREATE_BOOK: '/books/create',
  UPDATE_BOOK: (id) => `/books/update/${id}`,
  DELETE_BOOK: (id) => `/books/delete/${id}`,
  
  // Borrow
  BORROW: (bookId) => `/borrows/${bookId}`,
  RETURN: (borrowId) => `/borrows/return/${borrowId}`,
  ACTIVE_BORROWS: '/borrows/active',
  BORROW_HISTORY: '/borrows/my-history',
  OVERDUE_BORROWS: '/borrows/overdue',
  PAY_FINE: (borrowId) => `/borrows/pay-fine/${borrowId}`,
  
  // Reviews
  REVIEWS: (bookId) => `/reviews/${bookId}`,
  REVIEW_DETAILS: (reviewId) => `/reviews/${reviewId}`,
};

