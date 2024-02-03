import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

const utilities = {
  id: 'utilities',
  title: 'Tools',
  type: 'group',
  children: [

    {
      id: 'util-packages',
      title: 'Packages',
      type: 'item',
      url: '/packages',
      icon: LocalShippingIcon,
      breadcrumbs: false
    },

    {
      id: 'util-user',
      title: 'User Management',
      type: 'item',
      url: '/users',
      icon: ManageAccountsOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin']
    }
  ]
};

export default utilities;
