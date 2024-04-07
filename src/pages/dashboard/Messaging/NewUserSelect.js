import React, { useEffect, useState } from 'react';
import { Grid, Typography, MenuItem, FormControl, InputLabel, Select, Paper } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';
import { useMediaQuery } from '@mui/material';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

function NewUserSelect({ handleUserSelect, onCloseUserDrawer }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const isMobile = useMediaQuery('(max-width:800px)');
  const loggedInUserId = useSelector((state) => state.auth.userId);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`/user`);
        setUsers(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const handleUserChange = (event) => {
    const selectedUserId = event.target.value;
    setSelectedUser(selectedUserId);
    // Call the handleUserSelect function passed from the parent component
    handleUserSelect(selectedUserId);
    onCloseUserDrawer();
  };

  const paperStyle = {
    padding: 20,
    width: 280,
    margin: '20px auto',
    marginLeft: isMobile ? '20px' : '240px',
    marginTop: isMobile ? '55px' : '30px'
  };

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Select New User</Typography>
        </Grid>
      </Grid>
      <FormControl fullWidth variant="outlined">
        <InputLabel>User</InputLabel>
        <Select label="User" value={selectedUser} onChange={handleUserChange}>
          <MenuItem value="">Select User</MenuItem> {/* Add an empty option */}
          {users.map(
            (user) =>
              user._id !== loggedInUserId && (
                <MenuItem key={user._id} value={user._id}>
                  {`${user.firstname} ${user.lastname}`}
                </MenuItem>
              )
          )}
        </Select>
      </FormControl>
    </Paper>
  );
}
NewUserSelect.propTypes = {
  onCloseUserDrawer: PropTypes.func.isRequired,
  handleUserSelect: PropTypes.func.isRequired
};

export default NewUserSelect;
