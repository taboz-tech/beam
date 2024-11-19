import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import ProtectedRoute from './ProtectedRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/Dashboard')));
const ProfileSettingsPage = Loadable(lazy(() => import('pages/dashboard/Profile/ProfileSettingsPage')));
const UserPage = Loadable(lazy(() => import('pages/dashboard/Users/UsersPage')));
const ActivityLogPage = Loadable(lazy(() => import('pages/dashboard/ActivityLog/ActivityLogPage')));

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
    }
  ]
};

export default MainRoutes;
