import { Box, Typography } from '@mui/material';
import NavGroup from './NavGroup';
import menuItem from 'menu-items';
import { useSelector } from 'react-redux';

// ==============================|| DRAWER CONTENT - NAVIGATION ||============================== //

const Navigation = () => {
  const userRoles = useSelector((state) => state.auth.role);

  const filterMenuItems = (items) => {
    return items.filter((item) => {
      if (item.type === 'group') {
        item.children = filterMenuItems(item.children);
        return item.children.length > 0; // Only include the group if it has visible children
      } else if (item.type === 'item') {
        // Check if the user has the required role to see this item
        return !item.roles || item.roles.some((role) => userRoles.includes(role));
      }
      return true; // Include other types by default
    });
  };

  const filteredMenuItems = filterMenuItems(menuItem.items);

  const navGroups = filteredMenuItems.map((item) => {
    switch (item.type) {
      case 'group':
        return <NavGroup key={item.id} item={item} />;
      default:
        return (
          <Typography key={item.id} variant="h6" color="error" align="center">
            ............
          </Typography>
        );
    }
  });

  return <Box sx={{ pt: 2 }}>{navGroups}</Box>;
};

export default Navigation;
