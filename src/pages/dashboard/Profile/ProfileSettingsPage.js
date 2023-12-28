// ProfileSettingsPage.js
import React, { useState } from 'react';
import { Container, CssBaseline, Typography, Paper, Grid, List, ListItem, ListItemText, Avatar } from '@mui/material';
import { useSelector } from 'react-redux';
import { UserOutlined, LockOutlined } from '@ant-design/icons'; // Import icons from antd
import { CRow, CCol } from '@coreui/react'; // Import components from coreui/react
import ProfilePersonalForm from './ProfilePersonalForm';
import ProfilePasswordForm from './ProfilePasswordForm';
import maleIcon from 'assets/images/users/male_user_icon.png';
import femaleIcon from 'assets/images/users/female_user_icon.png';

const personalInitialValues = {
  firstname: 'John',
  lastname: 'Doe',
  email: 'john.doe@example.com',
  mobile: '1234567890'
};

const passwordInitialValues = {
  oldPassword: '',
  newPassword: '',
  confirmNewPassword: ''
};

const ProfileSettingsPage = () => {
  const [selectedOption, setSelectedOption] = useState('account');

  const username = useSelector((state) => state.auth.username);
  const gender = useSelector((state) => state.auth.gender);

  // Convert the gender to lowercase for case-insensitivity
  const lowerCaseGender = gender.toLowerCase();

  // Determine the appropriate avatar source based on the gender
  const avatarSource = lowerCaseGender === 'male' ? maleIcon : femaleIcon;

  const handlePersonalSubmit = (values) => {
    // Implement your logic to update personal information
    console.log('Personal Information:', values);
  };

  const handlePasswordSubmit = (values) => {
    // Implement your logic to check the old password and update the new password
    console.log('Password Information:', values);
  };

  return (
    <Container maxWidth="lg">
      <CssBaseline />
      <Grid container spacing={2}>
        <Grid item xs={3}>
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
        <Grid item xs={9}>
          <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
            <Typography variant="h5" gutterBottom>
              {selectedOption === 'account' ? 'Account Settings' : 'Password Settings'}
            </Typography>
            {selectedOption === 'account' ? (
              <ProfilePersonalForm initialValues={personalInitialValues} onSubmit={handlePersonalSubmit} />
            ) : (
              <ProfilePasswordForm initialValues={passwordInitialValues} onSubmit={handlePasswordSubmit} />
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfileSettingsPage;
