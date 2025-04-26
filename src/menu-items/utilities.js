import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import { HistoryOutlined } from '@mui/icons-material';

const utilities = {
  id: 'utilities',
  title: 'Tools',
  type: 'group',
  children: [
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
      id: 'util-students',
      title: 'Students',
      type: 'item',
      url: '/students',
      icon: HistoryOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-school',
      title: 'Schools',
      type: 'item',
      url: '/schools',
      icon: HistoryOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-payments',
      title: 'Payments',
      type: 'item',
      url: '/payments',
      icon: HistoryOutlined,
      breadcrumbs: false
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
      id: 'util-verification',
      title: 'Verification',
      type: 'item',
      url: 'verification',
      icon: HistoryOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-district',
      title: 'Districts',
      type: 'item',
      url: 'district',
      icon: HistoryOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-allocations',
      title: 'Allocations',
      type: 'item',
      url: 'allocations',
      icon: HistoryOutlined,
      breadcrumbs: false
    }
  ]
};

export default utilities;
