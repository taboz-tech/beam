import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Grid,
  Button,
  Typography,
  Divider,
  List,
  OutlinedInput,
  InputAdornment,
  Paper,
  Avatar,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import ChatListItem from './ChatList';
import { MoreVertOutlined, SearchOutlined } from '@mui/icons-material';
import WelcomeMessage from './Welcome';
import UserList from './UserList';
import SendIcon from '@mui/icons-material/Send';
import InputEmoji from 'react-input-emoji';
import { styled } from '@mui/system';
import { Drawer } from 'antd';
import NewUserSelect from './NewUserSelect';
import axiosInstance from 'configs/axiosConfig';
import { useSelector } from 'react-redux';
import { formatTime } from 'utils/formatTime';
import Swal from 'sweetalert2';
import { BorderColor } from '../../../../node_modules/@mui/icons-material/index';
import { useSocket } from 'configs/socket';

const UserListContainer = styled(Grid)(({ theme }) => ({
  borderRight: `3px solid ${theme.palette.divider}`,
  height: '82vh', // Set height to 82vh
  overflowY: 'hidden', // Hide overflow from the container
  position: 'relative' // Make sure the child container's position is relative
}));
const UserListScrollContainer = styled('div')({
  height: 'calc(100% - 115px)', // Adjust the height to fit within the available space, subtracting the height of the search input
  overflowY: 'auto' // Allow vertical scrolling
});

const ChatContainer = styled('div')({
  width: '100%',
  height: '82vh', // Set a fixed height for the chat container
  display: 'flex',
  flexDirection: 'column', // Set a column layout
  position: 'relative' // Position relative for absolute positioning of the message bar
});

const ChatListScrollContainer = styled('div')({
  height: 'calc(82vh - 170px)', // Allow the chat list to grow and fill the available space
  overflowY: 'auto' // Allow vertical scrolling
});

const NewMessageBar = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(1),
  backgroundColor: theme.palette.background.default,
  borderTop: `2px solid ${theme.palette.divider}`,
  width: '100%',
  height: '50px', // Set a fixed height for the message bar
  position: 'sticky', // Make the message bar stick to the bottom
  bottom: 0, // Stick the message bar to the bottom
  zIndex: 1000 // Ensure the message bar stays on top of other content
}));

const ChatContainerContainer = styled(Grid)(({ theme }) => ({
  paddingLeft: theme.spacing(3),
  backgroundColor: '#fcfcfc',
  height: '85vh',
  display: 'flex',
  flexDirection: 'column'
}));

const ChattingPageLarge = () => {
  const _id = useSelector((state) => state.auth.userId);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showChatText, setShowChatText] = useState(false);
  const [openUsers, setOpenUsers] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [fullUserName, setFullUserName] = useState('');
  const [lastLoginTime, setLastLoginTime] = useState('');
  const chatListRef = useRef(null);
  const socket = useSocket();

  // Fetch users' last messages from the server
  useEffect(() => {
    const fetchLastMessages = async () => {
      try {
        const response = await axiosInstance.get('message/last-messages');
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching last messages:', error);
      }
    };

    fetchLastMessages();
  }, []); // Fetch data only once when the component mounts

  // Add event listener for Escape key press
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        setSelectedChat(null); // Clear the selected chat
      }
    };

    // Add event listener when component mounts
    document.addEventListener('keydown', handleKeyPress);

    // Clean up and remove event listener when component unmounts
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  // Define fetchFilteredUsers function
  const fetchFilteredUsers = useCallback(async () => {
    try {
      const response = await axiosInstance.get('message/last-messages');
      // Filter users based on the search term and the role of the current user (sender or receiver)
      const filtered = response.data.filter((user) => {
        const { sender, receiver } = user.lastMessage || {};
        if (sender && sender._id === _id) {
          // If the current user is the sender, search the receiver's name
          const receiverName = `${user.lastMessage.receiver.firstname} ${user.lastMessage.receiver.lastname}`.toLowerCase();
          return receiverName.includes(searchTerm.toLowerCase());
        } else if (receiver && receiver._id === _id) {
          // If the current user is the receiver, search the sender's name
          const senderName = `${user.lastMessage.sender.firstname} ${user.lastMessage.sender.lastname}`.toLowerCase();
          return senderName.includes(searchTerm.toLowerCase());
        }
        return false; // Default to false if the current user is neither sender nor receiver
      });

      // Sort filtered users by the createdAt timestamp of their last message (newest first)
      filtered.sort((a, b) => {
        const createdAtA = new Date(a.lastMessage.createdAt);
        const createdAtB = new Date(b.lastMessage.createdAt);
        return createdAtB - createdAtA; // Sort in descending order
      });

      setFilteredUsers(filtered);
    } catch (error) {
      console.error('Error fetching last messages:', error);
    }
  }, [searchTerm, _id]);

  // Fetch filtered users when the component mounts or when users, searchTerm, or _id change
  useEffect(() => {
    fetchFilteredUsers();
  }, [users, searchTerm, _id, fetchFilteredUsers]);

  // Define fetchMessages function using useCallback
  const fetchMessages = useCallback(async () => {
    try {
      // Make GET request to fetch messages for the selected chat
      const response = await axiosInstance.get(`message/chats/${selectedChat}`);
      // Set the fetched messages to the state variable
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  }, [selectedChat]);

  // Fetch messages for the selected chat
  useEffect(() => {
    if (selectedChat && socket) {
      // If a chat is selected and the socket is available, fetch messages
      fetchMessages();
      fetchFilteredUsers();
    }
  }, [fetchFilteredUsers, fetchMessages, selectedChat, socket]);

  // Listen for incoming messages
  useEffect(() => {
    const handleReceiveMessage = (message) => {
      if (message.sender === selectedChat) {
        // If the sender is the same as the selectedChat, update messages
        setMessages((prevMessages) => [...prevMessages, message]);
        markMessageAsRead(message._id);
        fetchFilteredUsers();
      }
      // Always fetch filtered users regardless of message recipient
      fetchFilteredUsers();
    };

    if (socket) {
      socket.on('receive_message', handleReceiveMessage);

      // Clean up the event listener when the component unmounts
      return () => {
        socket.off('receive_message', handleReceiveMessage);
      };
    }
  }, [socket, selectedChat, fetchFilteredUsers]);

  const markMessageAsRead = (messageId) => {
    axiosInstance
      .put(`/message/${messageId}`)
      .then((response) => {
        if (response.status === 200) {
          return;
        } else {
          throw new Error('Failed to mark message as read');
        }
      })
      .catch((error) => {
        console.error('Error marking message as read:', error);
      });
  };

  // Scroll to the bottom of the chat list whenever selectedChat or messages change
  useEffect(() => {
    if (chatListRef.current) {
      chatListRef.current.scrollTop = chatListRef.current.scrollHeight;
    }
  }, [selectedChat, messages]);

  const handleChatClick = () => {
    if (text.trim() !== '') {
      const data = {
        receiver: selectedChat, // ID of the recipient user
        message: text // Text of the message
      };
      socket.emit('send_message', data); // Emit the 'send_message' event with message data
      fetchMessages(); // Fetch messages after sending the message
      fetchFilteredUsers(); // Fetch filtered users after sending the message
      setText(''); // Clear the message input field after sending
    }
  };

  const handleUserSelect = async (userId) => {
    try {
      setSelectedChat(userId);
      setShowChatText(true);

      // Fetch the user's full name and last login time
      const response = await axiosInstance.get(`user/fullname/${userId}`);
      const { fullName, lastLogin } = response.data;

      // Set the user's full name and last login time to state
      setFullUserName(fullName);
      setLastLoginTime(lastLogin);
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const showUserDrawer = () => {
    setOpenUsers(true);
  };

  const onCloseUserDrawer = () => {
    setOpenUsers(false);
  };
  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleCloseChat = () => {
    handleClose();
    setSelectedChat(null); // Clear the selected chat
    setMessages([]);
  };

  const handleDeleteChat = () => {
    handleClose();
    Swal.fire({
      title: 'Are you sure?',
      text: 'You are about to delete this chat. This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // If user confirms deletion, send delete request
        deleteMessage(selectedChat);
      }
    });
  };
  const deleteMessage = async (userId) => {
    try {
      // Send a DELETE request to the backend to delete the message
      const response = await axiosInstance.delete(`message/delete-messages/${userId}`);

      if (response.status === 200) {
        // Handle successful deletion
        // You can implement a state update here to remove the deleted message from the UI
        Swal.fire('Deleted!', 'Chat has been deleted.', 'success');
        fetchMessages();
        fetchFilteredUsers(); // Fetch filtered users after sending the message
        setSelectedChat(null);
        setFullUserName('');
        setLastLoginTime('');
      } else {
        // Handle unsuccessful deletion
        Swal.fire('Error!', 'Failed to delete chat.', 'error');
      }
    } catch (error) {
      console.error('Error deleting message:', error);
      Swal.fire('Error!', 'Failed to delete chat.', 'error');
    }
  };

  return (
    <>
      <Drawer
        title="User List"
        placement="left"
        closable={false}
        width={550}
        onClose={onCloseUserDrawer}
        open={openUsers}
        getContainer={false}
      >
        <NewUserSelect handleUserSelect={handleUserSelect} onCloseUserDrawer={onCloseUserDrawer} />
      </Drawer>

      <Grid container className="chattingpage" spacing={2}>
        <UserListContainer item xs={4}>
          <Grid
            container
            alignItems="center"
            justifyContent="space-between"
            sx={{
              paddingX: { xs: 0, sm: 2 }
            }}
          >
            <Grid item>
              <Typography variant="h2">Chats</Typography>
            </Grid>
            <Grid item>
              <BorderColor onClick={showUserDrawer} />
            </Grid>
          </Grid>
          <Grid item xs={12} md="auto" sx={{ paddingTop: { xs: '10px' }, textAlign: 'left' }}>
            <OutlinedInput
              size="small"
              id="header-search"
              startAdornment={
                <InputAdornment position="start" sx={{ marginRight: 0 }}>
                  <SearchOutlined />
                </InputAdornment>
              }
              aria-describedby="header-search-text"
              inputProps={{
                'aria-label': 'weight'
              }}
              placeholder="Search Chats"
              value={searchTerm}
              onChange={handleSearch}
            />
          </Grid>
          <Divider />
          <UserListScrollContainer>
            <List>
              <UserList users={filteredUsers} handleUserSelect={handleUserSelect} _id={_id} />
            </List>
          </UserListScrollContainer>
        </UserListContainer>
        <ChatContainerContainer item xs={8}>
          {selectedChat && (
            <Paper elevation={3} sx={{ backgroundColor: '#f5f5f5', padding: 2 }}>
              <Grid container alignItems="center">
                <Grid item>
                  <Avatar />
                </Grid>
                <Grid item sx={{ marginLeft: 2 }}>
                  <Typography variant="h4">{fullUserName}</Typography>
                  <Typography variant="body2">{lastLoginTime ? formatTime(lastLoginTime, 'chat') : lastLoginTime}</Typography>
                </Grid>
                <Grid item sx={{ marginLeft: 'auto' }}>
                  <IconButton onClick={handleMenuClick}>
                    <MoreVertOutlined />
                  </IconButton>
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                    <MenuItem onClick={handleCloseChat}>Close</MenuItem>
                    <MenuItem onClick={handleDeleteChat}>Delete</MenuItem>
                  </Menu>
                </Grid>
              </Grid>
            </Paper>
          )}

          <ChatContainer>
            <ChatListScrollContainer ref={chatListRef}>
              {selectedChat && showChatText ? (
                <>
                  <List className="chat-messages" style={{ flexGrow: 1, overflowY: 'auto' }}>
                    {messages.map((message, index) => (
                      <ChatListItem key={index} message={message} style={{ margin: '30px 0' }} _id={_id} fetchMessages={fetchMessages} />
                    ))}
                  </List>
                </>
              ) : (
                <WelcomeMessage />
              )}
            </ChatListScrollContainer>
          </ChatContainer>
          {selectedChat && showChatText && (
            <NewMessageBar>
              <InputEmoji
                value={text}
                onChange={setText}
                cleanOnEnter
                keepOpened={true}
                placeholder="Type a message"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleChatClick();
                  }
                }}
              />
              <Button onClick={handleChatClick} variant="contained" endIcon={<SendIcon />} />
            </NewMessageBar>
          )}
        </ChatContainerContainer>
      </Grid>
    </>
  );
};

export default ChattingPageLarge;
