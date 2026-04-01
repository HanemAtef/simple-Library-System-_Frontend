
export const ROUTES = {
  // Public Routes
  HOME: '/',
  BOOKS: '/books',
  BOOK_DETAILS: (id) => `/books/${id}`,
  LOGIN: '/login',
  REGISTER: '/register',
  
  // User Routes
  MY_BORROWS: '/my-borrows',
  BORROW_HISTORY: '/borrow-history',
  PROFILE: '/profile',
  MY_REVIEWS: '/my-reviews',
  
  // Admin Routes
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    BOOKS: '/admin/books',
    BORROWS: '/admin/borrows',
    USERS: '/admin/users',
    OVERDUE: '/admin/overdue',
    FINES: '/admin/fines',
    REVIEWS: '/admin/reviews',
  },
};