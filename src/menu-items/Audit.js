import ExtensionIcon from '@mui/icons-material/Extension';
import { AppstoreAddOutlined } from '@ant-design/icons';

const Audit = {
  id: 'utilities',
  title: 'Audit',
  type: 'group',
  children: [
    {
      id: 'util-audit-dashboard',
      title: 'Audit Dashboard',
      type: 'item',
      url: '/audit/dashboard',
      icon: AppstoreAddOutlined,
      breadcrumbs: false,
      roles: ['admin']
    },
    {
      id: 'util-audit',
      title: 'Audit',
      type: 'item',
      url: '/audit',
      icon: ExtensionIcon,
      breadcrumbs: false,
      roles: ['admin']
    }
  ]
};

export default Audit;
