import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import ProtectedRoute from './ProtectedRoute';

const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/Dashboard')));
const ProfileSettingsPage = Loadable(lazy(() => import('pages/dashboard/Profile/ProfileSettingsPage')));
const UserPage = Loadable(lazy(() => import('pages/dashboard/Users/UsersPage')));
const ActivityLogPage = Loadable(lazy(() => import('pages/dashboard/ActivityLog/ActivityLogPage')));
const SchoolPage = Loadable(lazy(() => import('pages/dashboard/Schools/SchoolPage')));
const StudentPage = Loadable(lazy(() => import('pages/dashboard/Students/StudentPage')));
const Payments = Loadable(lazy(() => import('pages/dashboard/Payments/index')));
const StudentVerification = Loadable(lazy(() => import('pages/dashboard/Verification/StudentVerification')));
const DistrictPage = Loadable(lazy(() => import('pages/dashboard/District/DistrictPage')));
const BudgetPage = Loadable(lazy(() => import('pages/dashboard/Budget/BudgetPage')));
const AuditDashboard = Loadable(lazy(() => import('pages/dashboard/Audit/AuditDashboard')));
const AuditPage = Loadable(lazy(() => import('pages/dashboard/Audit/AuditPage')));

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
      element: <ProtectedRoute roles={['admin', 'auditor']} />,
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
      path: 'schools',
      element: <ProtectedRoute roles={['admin', 'user']} />,
      children: [{ element: <SchoolPage />, path: '' }]
    },
    {
      path: 'students',
      element: <ProtectedRoute roles={['admin', 'user']} />,
      children: [{ element: <StudentPage />, path: '' }]
    },
    {
      path: 'payments',
      element: <ProtectedRoute />,
      children: [{ element: <Payments />, path: '' }]
    },
    {
      path: 'verification',
      element: <ProtectedRoute roles={['admin', 'auditor']} />,
      children: [{ element: <StudentVerification />, path: '' }]
    },
    {
      path: 'district',
      element: <ProtectedRoute roles={['admin', 'user']} />,
      children: [{ element: <DistrictPage />, path: '' }]
    },
    {
      path: 'allocations',
      element: <ProtectedRoute roles={['admin', 'auditor']} />,
      children: [{ element: <BudgetPage />, path: '' }]
    },
    {
      path: '/audit/dashboard',
      element: <ProtectedRoute roles={['admin', 'auditor']} />,
      children: [{ element: <AuditDashboard />, path: '' }]
    },
    {
      path: '/audit',
      element: <ProtectedRoute roles={['admin', 'auditor']} />,
      children: [{ element: <AuditPage />, path: '' }]
    }
  ]
};

export default MainRoutes;
