import React, { useState } from 'react';
import { IconButton, ListItem, Menu, MenuItem, Paper, Typography } from '@mui/material';
import { Done, DoneAll } from '@mui/icons-material';
import { formatTime } from 'utils/formatTime';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import { AccessTimeFilledOutlined, KeyboardArrowDown } from '../../../../node_modules/@mui/icons-material/index';

const ChatListItem = ({ message, _id, fetchMessages }) => {
  // Determine if the current user is the sender or receiver
  const isCurrentUserSender = message.sender._id === _id;
  const [isHovered, setIsHovered] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  // Open the options menu
  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  // Close the options menu
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Handle delete chat option
  const handleDeleteChat = () => {
    handleClose();
    // Show confirmation dialog using SweetAlert2
    Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to delete this message. This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // If user confirms deletion, send delete request
        deleteMessage(message._id);
      }
    });
  };
  const deleteMessage = async (messageId) => {
    try {
      // Send a DELETE request to the backend to delete the message
      const response = await axiosInstance.delete(`message/${messageId}`);

      if (response.status === 200) {
        // Handle successful deletion
        // You can implement a state update here to remove the deleted message from the UI
        Swal.fire('Deleted!', 'Your message has been deleted.', 'success');
        fetchMessages();
      } else {
        // Handle unsuccessful deletion
        Swal.fire('Error!', 'Failed to delete message.', 'error');
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      Swal.fire('Error!', 'Failed to delete message.', 'error');
    }
  };

  // Determine the alignment and background color based on the sender
  const alignStyle = isCurrentUserSender ? 'left' : 'right';
  const backgroundColor = isCurrentUserSender ? '#d3f4d3' : '#fff';

  // Determine the message status icon and color based on message status
  let statusIcon = null;
  if (isCurrentUserSender) {
    if (message.status === 'pending') {
      statusIcon = <Done fontSize="small" />; // Pending icon
    } else if (message.status === 'delivered') {
      statusIcon = <DoneAll fontSize="small" />; // Delivered icon
    } else if (message.status === 'read') {
      statusIcon = <DoneAll fontSize="small" style={{ color: 'blue' }} />; // Read icon with blue color
    } else {
      statusIcon = <AccessTimeFilledOutlined fontSize="small" />; // Default icon for other cases
    }
  }

  return (
    <ListItem disablePadding>
      {/* Use Paper component to create pager-like background */}
      <Paper
        elevation={3}
        style={{
          background: backgroundColor,
          color: '#000',
          padding: '10px',
          borderRadius: '15px',
          maxWidth: '70%',
          textAlign: 'left',
          marginBottom: '5px', // Add margin-bottom to create separation between messages
          position: 'relative', // Position for status icon
          marginLeft: alignStyle === 'left' ? 'auto' : '0'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: '10px',
            transform: 'translateY(-50%)'
          }}
        >
          {isHovered && (
            <>
              <IconButton onClick={handleMenuClick}>
                <KeyboardArrowDown fontSize="medium" />
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <MenuItem onClick={handleDeleteChat}>Delete</MenuItem>
              </Menu>
            </>
          )}
        </div>
        {/* Display message content */}
        <Typography variant="body1" gutterBottom>
          {message.message}
        </Typography>
        {/* Display timestamp and status icon */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption">{formatTime(message.createdAt, 'chat')}</Typography>
          {statusIcon && <div>{statusIcon}</div>}
        </div>
      </Paper>
    </ListItem>
  );
};

ChatListItem.propTypes = {
  message: PropTypes.object.isRequired, // Treat message as a single object
  _id: PropTypes.string.isRequired,
  fetchMessages: PropTypes.func.isRequired
};

export default ChatListItem;
