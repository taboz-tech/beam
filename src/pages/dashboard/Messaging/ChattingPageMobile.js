import React, { useState } from 'react';
import {
  Button,
  Grid,
  Typography,
  Divider,
  List,
  OutlinedInput,
  InputAdornment,
  IconButton,
  Paper,
  Avatar,
  Menu,
  MenuItem
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import InputEmoji from 'react-input-emoji';
import { styled } from '@mui/system';
import ChatListItem from './ChatList';
import { MoreVertOutlined, SearchOutlined } from '@mui/icons-material';
import WelcomeMessage from './Welcome';
import UserList from './UserList';
import { Drawer } from 'antd';
import NewUserSelect from './NewUserSelect';
import { BorderColor } from '../../../../node_modules/@mui/icons-material/index';

const UserListContainer = styled(Grid)({
  display: 'block',
  height: '87vh', // Make the user list container take the whole screen
  width: '100%' // Allow user list container to take full width
});
const UserListScrollContainer = styled('div')({
  height: 'calc(100% - 115px)', // Adjust the height to fit within the available space, subtracting the height of the search input
  overflowY: 'auto' // Allow vertical scrolling
});

const ChatContainerContainer = styled(Grid)({
  backgroundColor: '#fcfcfc',
  height: '79vh', // Make the chat container container take the whole screen
  display: 'flex',
  flexDirection: 'column',
  width: '100%' // Allow chat container container to take full width
});

const ChatContainer = styled('div')({
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflowY: 'auto'
});

const NewMessageBar = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(1),
  backgroundColor: theme.palette.background.default,
  borderTop: `5px solid ${theme.palette.divider}`,
  position: 'fixed', // Stick the message bar to the bottom of the screen
  bottom: '50px', // Align the message bar to the bottom of the screen
  width: '95%' // Make the message bar take the full width of the screen
}));

const MobileUserListButton = styled(IconButton)({
  position: 'fixed',
  top: 10,
  right: 10
});

const ChattingPageMobile = () => {
  const [messages, setMessages] = useState([{ content: 'Hello!', sender: { name: 'System' } }]);
  const [text, setText] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserList, setShowUserList] = useState(true);
  const [showChatContainer, setShowChatContainer] = useState(false);
  const [openUsers, setOpenUsers] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleChatClick = () => {
    const newMessage = { content: text, sender: { name: 'User' }, status: 'delivered' };
    setMessages([...messages, newMessage]);
    setText('');
  };

  const handleUserSelect = (chatId) => {
    setSelectedChat(chatId);
    setShowUserList(false);
    setShowChatContainer(true);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleToggleChatContainer = () => {
    setShowChatContainer(!showChatContainer);
    setShowUserList(true);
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
    handleToggleChatContainer();
  };

  const handleDeleteChat = () => {
    // Implement deletion logic here
    setAnchorEl(null);
  };

  const users = [
    { id: 1, name: 'Taboz', lastMessage: 'Ndaona mafonero avaita cause', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' },
    { id: 1, name: 'Tele', lastMessage: 'i will manage to handle it today', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' },
    { id: 1, name: 'Taboz', lastMessage: 'Ndaona mafonero avaita cause', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' },
    { id: 1, name: 'Taboz', lastMessage: 'Ndaona mafonero avaita cause', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' },
    { id: 1, name: 'Taboz', lastMessage: 'Ndaona mafonero avaita cause', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' },
    { id: 1, name: 'Taboz', lastMessage: 'Ndaona mafonero avaita cause', lastMessageTime: '12:00pm' },
    { id: 2, name: 'John', lastMessage: 'Hey there!', lastMessageTime: '10:30am' },
    { id: 3, name: 'Emily', lastMessage: 'How are you?', lastMessageTime: 'Yesterday' },
    { id: 4, name: 'Alice', lastMessage: 'See you later!', lastMessageTime: '2 days ago' },
    { id: 5, name: 'Bob', lastMessage: 'Goodbye!', lastMessageTime: '3 days ago' }
  ];

  return (
    <>
      <Drawer
        title="User List"
        placement="left"
        closable={false}
        width={350}
        onClose={onCloseUserDrawer}
        open={openUsers}
        getContainer={false}
      >
        <NewUserSelect handleUserSelect={handleUserSelect} onCloseUserDrawer={onCloseUserDrawer} />
      </Drawer>

      <Grid container className="chattingpage" spacing={2}>
        {showUserList && (
          <UserListContainer item xs={12}>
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
                {users.map((user) => (
                  <UserList key={user.id} user={user} handleUserSelect={handleUserSelect} />
                ))}
              </List>
            </UserListScrollContainer>
          </UserListContainer>
        )}
        {showChatContainer && (
          <ChatContainerContainer item xs={12}>
            <Paper elevation={3} sx={{ backgroundColor: '#f5f5f5', padding: 2 }}>
              <Grid container alignItems="center">
                <Grid item>
                  <Avatar />
                </Grid>
                <Grid item sx={{ marginLeft: 2 }}>
                  {selectedChat && (
                    <>
                      <Typography variant="h4">{users.find((user) => user.id === selectedChat)?.name}</Typography>
                      <Typography variant="body2">Last seen today at 13:48</Typography>
                    </>
                  )}
                </Grid>
                <Grid item sx={{ marginLeft: 'auto' }}>
                  <IconButton onClick={handleMenuClick}>
                    <MoreVertOutlined />
                  </IconButton>
                  <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                    <MenuItem onClick={handleClose}>Close</MenuItem>
                    <MenuItem onClick={handleDeleteChat}>Delete</MenuItem>
                  </Menu>
                </Grid>
              </Grid>
            </Paper>
            <ChatContainer>
              <List className="chat-messages" style={{ flexGrow: 1, overflowY: 'auto', paddingTop: '20px' }}>
                {selectedChat ? (
                  messages.map((message, index) => <ChatListItem key={index} message={message} style={{ margin: '30px 0' }} />)
                ) : (
                  <WelcomeMessage />
                )}
              </List>
            </ChatContainer>
          </ChatContainerContainer>
        )}
        {/* Move NewMessageBar outside of the ChatContainerContainer */}
        {selectedChat && (
          <NewMessageBar>
            <InputEmoji value={text} onChange={setText} cleanOnEnter keepOpened={true} placeholder="Type a message" />
            <Button onClick={handleChatClick} variant="contained" endIcon={<SendIcon />} />
          </NewMessageBar>
        )}
        {showChatContainer && (
          <MobileUserListButton onClick={handleToggleChatContainer}>
            <BorderColor />
          </MobileUserListButton>
        )}
      </Grid>
    </>
  );
};

export default ChattingPageMobile;
