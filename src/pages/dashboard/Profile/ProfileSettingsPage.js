import React, { useState, useEffect } from 'react';
import { Container, CssBaseline, Typography, Paper, Grid, List, ListItem, ListItemText, Avatar } from '@mui/material';
import { useSelector } from 'react-redux';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { CRow, CCol } from '@coreui/react';
import ProfilePersonalForm from './ProfilePersonalForm';
import ProfilePasswordForm from './ProfilePasswordForm';
import maleIcon from 'assets/images/users/male_user_icon.png';
import femaleIcon from 'assets/images/users/female_user_icon.png';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';

const ProfileSettingsPage = () => {
  const [selectedOption, setSelectedOption] = useState('account');
  const [personalInitialValues, setPersonalInitialValues] = useState({
    firstname: '',
    lastname: '',
    email: '',
    mobile: ''
  });

  const [passwordInitialValues] = useState({
    oldPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });

  const username = useSelector((state) => state.auth.username);
  const gender = useSelector((state) => state.auth.gender);
  const userId = useSelector((state) => state.auth.userId);

  // Convert the gender to lowercase for case-insensitivity
  const lowerCaseGender = gender.toLowerCase();

  // Determine the appropriate avatar source based on the gender
  const avatarSource = lowerCaseGender === 'male' ? maleIcon : femaleIcon;

  useEffect(() => {
    // Fetch user details from the API endpoint
    const fetchUserDetails = async () => {
      try {
        // Make a GET request to your user details endpoint using Axios
        const response = await axiosInstance.get(`/user/${userId}`);
        if (response.status === 200) {
          setPersonalInitialValues({
            firstname: response.data.firstname,
            lastname: response.data.lastname,
            email: response.data.email,
            mobile: response.data.mobile
          });
        } else {
          throw new Error('Failed to fetch user details');
        }
      } catch (error) {
        console.error('Error fetching user details:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load user details. Please try again later.'
        });
      }
    };

    fetchUserDetails();
  }, [userId]);

  const handlePersonalSubmit = async (values) => {
    try {
      // Make a PUT request to update user details
      const response = await axiosInstance.put(`/user/update/${userId}`, values);

      if (response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'User details updated successfully!'
        });
      } else {
        throw new Error('Failed to update user details');
      }
    } catch (error) {
      console.error('Error updating user details:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to update user details. Please try again later.'
      });
    }
  };

  const handlePasswordSubmit = async (values) => {
    // Destructure values to get oldPassword, newPassword, and confirmNewPassword
    const { oldPassword, newPassword, confirmNewPassword } = values;

    // Confirm if the new password and its confirmation match
    if (newPassword !== confirmNewPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'New password and confirmation do not match.'
      });
      return;
    }

    try {
      // Make a PUT request to update the password
      const response = await axiosInstance.put(`/user/update-password/${userId}`, {
        oldPassword,
        newPassword
      });

      if (response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Password updated successfully!'
        });
      } else {
        throw new Error('Failed to update password');
      }
    } catch (error) {
      console.error('Error updating password:', error);

      if (error.response && error.response.data && error.response.data.error === 'Incorrect old password') {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Incorrect old password. Please enter the correct old password.'
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update password. Please try again later.'
        });
      }
    }
  };

  return (
    <Container maxWidth="lg">
      <CssBaseline />
      <Grid container spacing={2}>
        <Grid item xs={12} sm={3}>
          <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
            <Grid container alignItems="center" spacing={2}>
              <Grid item>
                <Avatar alt="profile user" src={avatarSource} style={{ width: 64, height: 64 }} />
              </Grid>
              <Grid item>
                <Typography variant="h6" gutterBottom>
                  {username}
                </Typography>
              </Grid>
            </Grid>
            <List>
              <ListItem button selected={selectedOption === 'account'} onClick={() => setSelectedOption('account')}>
                <CRow className="align-items-center">
                  <CCol xs="auto">
                    <UserOutlined style={{ marginRight: '8px' }} />
                  </CCol>
                  <CCol>
                    <ListItemText primary="Account Settings" />
                  </CCol>
                </CRow>
              </ListItem>
              <ListItem button selected={selectedOption === 'password'} onClick={() => setSelectedOption('password')}>
                <CRow className="align-items-center">
                  <CCol xs="auto">
                    <LockOutlined style={{ marginRight: '8px' }} />
                  </CCol>
                  <CCol>
                    <ListItemText primary="Password Settings" />
                  </CCol>
                </CRow>
              </ListItem>
            </List>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={9}>
          <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
            <Typography variant="h5" gutterBottom>
              {selectedOption === 'account' ? 'Account Settings' : 'Password Settings'}
            </Typography>
            {selectedOption === 'account' && personalInitialValues.firstname ? (
              <ProfilePersonalForm initialValues={personalInitialValues} onSubmit={handlePersonalSubmit} />
            ) : (
              selectedOption === 'password' && <ProfilePasswordForm initialValues={passwordInitialValues} onSubmit={handlePasswordSubmit} />
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} style={{ textAlign: 'center', paddingTop: '20px' }}>
          <img
            style={{
              zIndex: 10,
              maxWidth: '100%',
              height: 'auto'
            }}
            src={avatar1}
            alt="hotCourier"
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfileSettingsPage;
