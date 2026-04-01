import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import RootLayout from './components/Layouts/RootLayout';
import HomePage from './Pages/public/HomePage';
import BooksPage from './Pages/public/BooksPage';
import BookDetailsPage from './Pages/public/BookDetailsPage';
import LoginPage from './Pages/public/LoginPage';
import RegisterPage from './Pages/public/RegisterPage';
import MyBorrowsPage from './Pages/user/MyBorrowsPage';
import BorrowHistoryPage from './Pages/user/BorrowHistoryPage';
import ProfilePage from './Pages/user/ProfilePage';
import DashboardPage from './Pages/admin/DashboardPage';
import BooksManagementPage from './Pages/admin/BooksManagementPage';
import OverduePage from './Pages/admin/OverduePage';
import NotFoundPage from './Pages/public/NotFoundPage';
import PrivateRoute from './components/Auth/PrivateRoute';
import AdminRoute from './components/Auth/AdminRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'books', element: <BooksPage /> },
      { path: 'books/:id', element: <BookDetailsPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      {
        path: 'my-borrows',element: <PrivateRoute />,
        children: [{ index: true, element: <MyBorrowsPage /> }],
      },
      {
        path: 'borrow-history',
        element: <PrivateRoute />,
        children: [{ index: true, element: <BorrowHistoryPage /> }],
      },
      {
        path: 'profile',
        element: <PrivateRoute />,
        children: [{ index: true, element: <ProfilePage /> }],
      },
      {
        path: 'admin',
        element: <AdminRoute />,
        children: [
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'books', element: <BooksManagementPage /> },
          { path: 'overdue', element: <OverduePage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
