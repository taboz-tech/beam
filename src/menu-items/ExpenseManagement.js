import { AppstoreAddOutlined, CreditCardOutlined } from '@ant-design/icons';

const ExpenseManagement = {
  id: 'utilities',
  title: 'Expense Management',
  type: 'group',
  children: [
    {
      id: 'util-expense',
      title: 'Expense',
      type: 'item',
      url: '/expenses',
      icon: CreditCardOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-expenseCategories',
      title: 'Categories',
      type: 'item',
      url: '/expense/categories',
      icon: AppstoreAddOutlined,
      breadcrumbs: false,
      roles: ['admin']
    }
  ]
};

export default ExpenseManagement;
