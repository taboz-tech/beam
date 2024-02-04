import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import PackagesPage from 'pages/dashboard/Packages/PackagesPage';
import ProtectedRoute from './ProtectedRoute';
import ProfileSettingsPage from 'pages/dashboard/Profile/ProfileSettingsPage';
import UserPage from 'pages/dashboard/Users/UsersPage';
import ActivityLogPage from 'pages/dashboard/ActivityLog/ActivityLogPage';
import AssignmentsPage from 'pages/dashboard/Assignment/AssignmentPage';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/Dashboard')));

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
    }
  ]
};

export default MainRoutes;
