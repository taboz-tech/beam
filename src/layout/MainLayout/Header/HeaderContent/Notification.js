import React, { useRef, useState, useEffect } from 'react';
import { useTheme } from '@mui/material/styles';
import {
  Avatar,
  Badge,
  Box,
  ClickAwayListener,
  IconButton,
  List,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Paper,
  Popper,
  useMediaQuery
} from '@mui/material';
import MainCard from 'components/MainCard';
import Transitions from 'components/@extended/Transitions';
import { CloseOutlined } from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { NotificationsOutlined } from '@mui/icons-material';
import { dispatch } from 'store/index';
import { removeNotification } from 'store/reducers/notifications';
import moment from 'moment';

// sx styles
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem'
};

const actionSX = {
  mt: '6px',
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',

  transform: 'none'
};

const Notification = () => {
  const theme = useTheme();
  const matchesXs = useMediaQuery(theme.breakpoints.down('md'));
  const auth = useSelector((state) => state.auth);
  const { userId } = auth;
  const notifications = useSelector((state) => state.notifications.notifications || []).filter(
    (notification) => notification.userId === userId
  );

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const iconBackColorOpen = 'grey.300';
  const iconBackColor = 'grey.100';
  const handleNotificationClick = (index) => {
    dispatch(removeNotification(index));
  };

  useEffect(() => {
    // You can add logic to check if the session is about to expire and trigger the notification
  }, []);

  const formatDate = (time) => {
    const momentTime = moment(time);

    if (momentTime.isSame(moment(), 'day')) {
      return momentTime.format('[Today at] HH:mm');
    } else if (momentTime.isSame(moment().subtract(1, 'day'), 'day')) {
      return momentTime.format('[Yesterday at] HH:mm');
    } else if (momentTime.isSame(moment(), 'week')) {
      return momentTime.format('[On] dddd [at] HH:mm');
    } else {
      return momentTime.format('DD/MM/YYYY');
    }
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <IconButton
        disableRipple
        color="secondary"
        sx={{ color: 'text.primary', bgcolor: open ? iconBackColorOpen : iconBackColor }}
        aria-label="open profile"
        ref={anchorRef}
        aria-controls={open ? 'profile-grow' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
      >
        <Badge badgeContent={notifications.length} color="primary">
          <NotificationsOutlined />
        </Badge>
      </IconButton>
      <Popper
        placement={matchesXs ? 'bottom' : 'bottom-end'}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
        popperOptions={{
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [matchesXs ? -5 : 0, 9]
              }
            }
          ]
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            <Paper
              sx={{
                boxShadow: theme.customShadows.z1,
                width: '100%',
                minWidth: 285,
                maxWidth: 420,
                [theme.breakpoints.down('md')]: {
                  maxWidth: 285
                },
                maxHeight: '80vh', // Set maxHeight for scrollability
                overflowY: 'auto' // Enable vertical scrolling
              }}
            >
              <ClickAwayListener onClickAway={handleClose}>
                <MainCard
                  title="Notifications"
                  elevation={0}
                  border={false}
                  content={false}
                  secondary={
                    <IconButton size="small" onClick={handleToggle}>
                      <CloseOutlined />
                    </IconButton>
                  }
                >
                  <List
                    component="nav"
                    sx={{
                      p: 0,
                      '& .MuiListItemButton-root': {
                        py: 0.5,
                        '& .MuiAvatar-root': avatarSX,
                        '& .MuiListItemSecondaryAction-root': { ...actionSX, position: 'relative' }
                      }
                    }}
                  >
                    {/* Display notifications from Redux state */}
                    {notifications.map((notification, index) => (
                      <ListItemButton key={index} onClick={() => handleNotificationClick(index)}>
                        <ListItemAvatar>
                          <Avatar
                            sx={{
                              color: 'primary.main',
                              bgcolor: 'primary.lighter'
                            }}
                          >
                            <NotificationsOutlined />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText primary={notification.notification} secondary={formatDate(notification.time)} />
                      </ListItemButton>
                    ))}
                  </List>
                </MainCard>
              </ClickAwayListener>
            </Paper>
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default Notification;
