import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import LocationCityOutlinedIcon from '@mui/icons-material/LocationCityOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';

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
      icon: SchoolOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'user']
    },
    {
      id: 'util-school',
      title: 'Schools',
      type: 'item',
      url: '/schools',
      icon: LocationCityOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'user']
    },
    {
      id: 'util-payments',
      title: 'Payments',
      type: 'item',
      url: '/payments',
      icon: PaymentOutlinedIcon,
      breadcrumbs: false
    },
    {
      id: 'util-log',
      title: 'Activity Log',
      type: 'item',
      url: '/logs',
      icon: HistoryOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'auditor']
    },
    {
      id: 'util-verification',
      title: 'Verification',
      type: 'item',
      url: '/verification',
      icon: VerifiedUserOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'auditor']
    },
    {
      id: 'util-district',
      title: 'Districts',
      type: 'item',
      url: '/district',
      icon: MapOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'user']
    },
    {
      id: 'util-allocations',
      title: 'Allocations',
      type: 'item',
      url: '/allocations',
      icon: AssignmentTurnedInOutlinedIcon,
      breadcrumbs: false,
      roles: ['admin', 'auditor']
    }
  ]
};

export default utilities;
