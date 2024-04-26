import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import ProtectedRoute from './ProtectedRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/Dashboard')));
const PackagesPage = Loadable(lazy(() => import('pages/dashboard/Packages/PackagesPage')));
const ProfileSettingsPage = Loadable(lazy(() => import('pages/dashboard/Profile/ProfileSettingsPage')));
const UserPage = Loadable(lazy(() => import('pages/dashboard/Users/UsersPage')));
const ActivityLogPage = Loadable(lazy(() => import('pages/dashboard/ActivityLog/ActivityLogPage')));
const AssignmentsPage = Loadable(lazy(() => import('pages/dashboard/Assignment/AssignmentPage')));
const ChattingPage = Loadable(lazy(() => import('pages/dashboard/Messaging/ChattingPage')));
const ExpensePage = Loadable(lazy(() => import('pages/dashboard/Expenses/ExpensePage')));
const ExpenseCategoryPage = Loadable(lazy(() => import('pages/dashboard/Expenses/ExpenceCategories/ExpenseCategoryPage')));
const DailyReportPage = Loadable(lazy(() => import('pages/dashboard/DailyReport/DailyReportPage')));

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <ProtectedRoute />,
      children: [{ element: <DashboardDefault />, path: '' }]
    },

    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <ProtectedRoute />,
          children: [{ element: <DashboardDefault />, path: '' }]
        }
      ]
    },

    {
      path: 'packages',
      element: <ProtectedRoute />,
      children: [{ element: <PackagesPage />, path: '' }]
    },
    {
      path: 'logs',
      element: <ProtectedRoute />,
      children: [{ element: <ActivityLogPage />, path: '' }]
    },
    {
      path: 'profile',
      element: <ProtectedRoute />,
      children: [{ element: <ProfileSettingsPage />, path: '' }]
    },
    {
      path: 'users',
      element: <ProtectedRoute roles={['admin']} />,
      children: [{ element: <UserPage />, path: '' }]
    },
    {
      path: 'assignments',
      element: <ProtectedRoute />,
      children: [{ element: <AssignmentsPage />, path: '' }]
    },
    {
      path: 'messages',
      element: <ProtectedRoute />,
      children: [{ element: <ChattingPage />, path: '' }]
    },
    {
      path: 'expenses',
      element: <ProtectedRoute />,
      children: [{ element: <ExpensePage />, path: '' }]
    },
    {
      path: 'expense/categories',
      element: <ProtectedRoute roles={['admin']} />,
      children: [{ element: <ExpenseCategoryPage />, path: '' }]
    },
    {
      path: 'reports',
      element: <ProtectedRoute />,
      children: [{ element: <DailyReportPage />, path: '' }]
    }
  ]
};

export default MainRoutes;
