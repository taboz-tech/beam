import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { HistoryOutlined } from '@mui/icons-material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import { MessageOutlined } from '@mui/icons-material';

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
    },
    {
      id: 'util-log',
      title: 'Activity Log',
      type: 'item',
      url: '/logs',
      icon: HistoryOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-assignments',
      title: 'Assignments',
      type: 'item',
      url: '/assignments',
      icon: AssignmentIcon,
      breadcrumbs: false
    },
    {
      id: 'util-messaging',
      title: 'Messages',
      type: 'item',
      url: '/messages',
      icon: MessageOutlined,
      breadcrumbs: false
    }
  ]
};

export default utilities;
