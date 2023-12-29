import {
  DollarOutlined,
  AppstoreAddOutlined,
  ShoppingOutlined,
  DatabaseOutlined,
  BarChartOutlined,
  SettingOutlined,
  CreditCardOutlined
} from '@ant-design/icons';

const utilities = {
  id: 'utilities',
  title: 'Tools',
  type: 'group',
  children: [
    {
      id: 'util-typography',
      title: 'Transaction',
      type: 'item',
      url: '/transactions',
      icon: DollarOutlined
    },

    {
      id: 'util-items',
      title: 'Items',
      type: 'item',
      url: '/items',
      icon: ShoppingOutlined
    },

    {
      id: 'util-transaction',
      title: 'Reporting',
      type: 'item',
      url: '/reporting',
      icon: BarChartOutlined
    },

    {
      id: 'util-assets',
      title: 'Assets',
      type: 'item',
      url: '/assets',
      icon: DatabaseOutlined
    },
    {
      id: 'util-categories',
      title: 'Categories',
      type: 'item',
      url: '/categories',
      icon: AppstoreAddOutlined
    },
    {
      id: 'util-maintenance',
      title: 'Maintenance',
      type: 'item',
      url: '/maintenance',
      icon: SettingOutlined
    },
    {
      id: 'util-expense',
      title: 'Expense',
      type: 'item',
      url: '/expenses',
      icon: CreditCardOutlined
    }
  ]
};

export default utilities;
