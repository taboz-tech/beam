import { Done, DoneAll } from '@mui/icons-material';
import { Paper, Grid, Typography, Avatar, Badge } from '@mui/material';
import { styled } from '@mui/system';
import PropTypes from 'prop-types';
import { formatTime } from 'utils/formatTime';

const UserListItem = styled(Paper)(({ theme }) => ({
  padding: '10px 12px', // Add padding to top and bottom
  marginBottom: '5px', // Add bottom margin
  cursor: 'pointer', // Change cursor to pointer on hover
  '&:hover': {
    backgroundColor: theme.palette.action.hover // Change background color on hover
  }
}));

export default function UserList({ users, handleUserSelect, _id }) {
  return (
    <>
      {users.map((user) => {
        // Determine if the current user is the sender or receiver
        const isSender = user.lastMessage.sender._id === _id;
        const isReceiver = user.lastMessage.receiver._id === _id;

        // Display the message only if the user is the sender or receiver
        if (isSender || isReceiver) {
          // Determine the status of the message
          let messageStatus = '';
          if (user.lastMessage.status === 'pending') {
            messageStatus = <Done sx={{ fontSize: 12 }} />;
          } else if (user.lastMessage.status === 'delivered') {
            messageStatus = <DoneAll sx={{ fontSize: 12 }} />;
          } else if (user.lastMessage.status === 'read' && isSender) {
            messageStatus = <DoneAll sx={{ color: 'blue', fontSize: 12 }} />;
          }

          // Get the name of the other party involved in the conversation
          const otherPartyName = isSender
            ? `${user.lastMessage.receiver.firstname} ${user.lastMessage.receiver.lastname}`
            : `${user.lastMessage.sender.firstname} ${user.lastMessage.sender.lastname}`;

          // Determine the ID of the user to pass to the onClick handler
          const userId = isSender ? user.lastMessage.receiver._id : user.lastMessage.sender._id;

          // Determine unread count badge
          const unreadCount = user.unreadCount > 0 ? user.unreadCount : null;

          return (
            <UserListItem key={user.lastMessage._id} elevation={3} onClick={() => handleUserSelect(userId)}>
              <Grid container spacing={2} alignItems="center">
                <Grid item>
                  <Avatar>{isSender ? user.lastMessage.receiver.firstname[0] : user.lastMessage.sender.firstname[0]}</Avatar>
                </Grid>
                <Grid item xs={9}>
                  <Grid container justifyContent="space-between" alignItems="center">
                    <Grid item>
                      <Typography variant="h4">{otherPartyName}</Typography>
                    </Grid>
                    <Grid item>
                      <Typography variant="body2">{formatTime(user.lastMessage.createdAt)}</Typography>
                    </Grid>
                  </Grid>
                  <Grid container alignItems="center">
                    {/* Add container to align icon and message */}
                    {isSender && messageStatus && <Grid item>{messageStatus}</Grid>}
                    <Grid item xs={isSender ? 11 : 12}>
                      {/* Adjust the size to fit the message */}
                      <Typography>
                        {user.lastMessage.message.length > 25 ? `${user.lastMessage.message.slice(0, 28)}...` : user.lastMessage.message}
                      </Typography>
                    </Grid>
                    {unreadCount && (
                      <Grid item>
                        <Badge badgeContent={unreadCount} color="primary"></Badge>
                      </Grid>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </UserListItem>
          );
        }
        return null; // Return null for messages that are neither sent nor received by the user
      })}
    </>
  );
}

UserList.propTypes = {
  users: PropTypes.array.isRequired,
  handleUserSelect: PropTypes.func.isRequired,
  _id: PropTypes.string.isRequired
};
