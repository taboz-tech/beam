import { lazy } from 'react';
import Loadable from 'components/Loadable';
import MainLayout from 'layout/MainLayout';
import AddTransaction from 'pages/dashboard/Transactions/AddTransaction';
import ItemsPage from 'pages/dashboard/Items/ItemsPage';
import AssetPage from 'pages/dashboard/Assets/AssetPage';
import MaintenancePage from 'pages/dashboard/Assets/Maintenance/MaintenancePage';
import ExpensePage from 'pages/dashboard/Expenses/ExpensePage';
import ProtectedRoute from './ProtectedRoute';
import Reporting from 'pages/dashboard/Reporting/Reporting';
import CategoryPage from 'pages/dashboard/Assets/AssetCategories/CategoryPage';
import ProfileSettingsPage from 'pages/dashboard/Profile/ProfileSettingsPage';
import UserPage from 'pages/dashboard/Users/UsersPage';
import ExpenseCategoryPage from 'pages/dashboard/Expenses/ExpenceCategories/ExpenseCategoryPage';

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
      path: 'transactions',
      element: <ProtectedRoute />,
      children: [{ element: <AddTransaction />, path: '' }]
    },

    {
      path: 'reporting',
      element: <ProtectedRoute />,
      children: [{ element: <Reporting />, path: '' }]
    },

    {
      path: 'items',
      element: <ProtectedRoute />,
      children: [{ element: <ItemsPage />, path: '' }]
    },

    {
      path: 'assets',
      element: <ProtectedRoute />,
      children: [{ element: <AssetPage />, path: '' }]
    },
    {
      path: 'categories',
      element: <ProtectedRoute roles={['admin']} />,
      children: [{ element: <CategoryPage />, path: '' }]
    },
    {
      path: 'maintenance',
      element: <ProtectedRoute />,
      children: [{ element: <MaintenancePage />, path: '' }]
    },
    {
      path: 'expenses',
      element: <ProtectedRoute />,
      children: [{ element: <ExpensePage />, path: '' }]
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
      path: 'expense/categories',
      element: <ProtectedRoute roles={['admin']} />,
      children: [{ element: <ExpenseCategoryPage />, path: '' }]
    }
  ]
};

export default MainRoutes;
