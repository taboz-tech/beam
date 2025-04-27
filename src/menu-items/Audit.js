import FactCheckIcon from '@mui/icons-material/FactCheck';
import { DashboardOutlined } from '@ant-design/icons';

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
      icon: DashboardOutlined, // better for dashboard
      breadcrumbs: false,
      roles: ['admin', 'auditor']
    },
    {
      id: 'util-audit',
      title: 'Audit',
      type: 'item',
      url: '/audit',
      icon: FactCheckIcon, // better for audit
      breadcrumbs: false,
      roles: ['admin', 'auditor']
    }
  ]
};

export default Audit;
