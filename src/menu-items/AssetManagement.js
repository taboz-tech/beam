import { AppstoreAddOutlined, DatabaseOutlined, SettingOutlined } from '@ant-design/icons';

const AssetManagement = {
  id: 'utilities',
  title: 'Asset Management',
  type: 'group',
  children: [
    {
      id: 'util-assets',
      title: 'Assets',
      type: 'item',
      url: '/assets',
      icon: DatabaseOutlined,
      breadcrumbs: false
    },
    {
      id: 'util-assetCategories',
      title: 'Categories',
      type: 'item',
      url: '/categories',
      icon: AppstoreAddOutlined,
      breadcrumbs: false,
      roles: ['admin']
    },
    {
      id: 'util-maintenance',
      title: 'Maintenance',
      type: 'item',
      url: '/maintenance',
      icon: SettingOutlined,
      breadcrumbs: false
    }
  ]
};

export default AssetManagement;
