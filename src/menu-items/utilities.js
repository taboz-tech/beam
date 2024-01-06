import { DollarOutlined, ShoppingOutlined, BarChartOutlined, CreditCardOutlined } from '@ant-design/icons';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';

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
      icon: DollarOutlined,
      breadcrumbs: false
    },

    {
      id: 'util-items',
      title: 'Items',
      type: 'item',
      url: '/items',
      icon: ShoppingOutlined,
      breadcrumbs: false
    },

    {
      id: 'util-transaction',
      title: 'Reporting',
      type: 'item',
      url: '/reporting',
      icon: BarChartOutlined,
      breadcrumbs: false
    },

    {
      id: 'util-expense',
      title: 'Expense',
      type: 'item',
      url: '/expenses',
      icon: CreditCardOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-user',
      title: 'User Management',
      type: 'item',
      url: '/users',
      icon: ManageAccountsOutlinedIcon,
      breadcrumbs: false
    }
  ]
};

export default utilities;
