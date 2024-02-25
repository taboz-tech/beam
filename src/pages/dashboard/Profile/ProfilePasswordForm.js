import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { Button, Grid, InputLabel, OutlinedInput, Typography, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import PropTypes from 'prop-types';

const ProfilePasswordForm = ({ initialValues, onSubmit }) => {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  const toggleShowPassword = (passwordType) => {
    switch (passwordType) {
      case 'oldPassword':
        setShowOldPassword(!showOldPassword);
        break;
      case 'newPassword':
        setShowNewPassword(!showNewPassword);
        break;
      case 'confirmNewPassword':
        setShowConfirmNewPassword(!showConfirmNewPassword);
        break;
      default:
        break;
    }
  };

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      <Form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="h6" mb={2}>
              Change Password
            </Typography>
            <div>
              <InputLabel htmlFor="oldPassword">Old Password</InputLabel>
              <Field
                as={OutlinedInput}
                name="oldPassword"
                type={showOldPassword ? 'text' : 'password'}
                label="Old Password"
                id="oldPassword"
                fullWidth
                margin="normal"
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleShowPassword('oldPassword')} edge="end">
                      {showOldPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </div>
            <div>
              <InputLabel htmlFor="newPassword">New Password</InputLabel>
              <Field
                as={OutlinedInput}
                name="newPassword"
                type={showNewPassword ? 'text' : 'password'}
                label="New Password"
                id="newPassword"
                fullWidth
                margin="normal"
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleShowPassword('newPassword')} edge="end">
                      {showNewPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </div>
            <div>
              <InputLabel htmlFor="confirmNewPassword">Confirm New Password</InputLabel>
              <Field
                as={OutlinedInput}
                name="confirmNewPassword"
                type={showConfirmNewPassword ? 'text' : 'password'}
                label="Confirm New Password"
                id="confirmNewPassword"
                fullWidth
                margin="normal"
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton onClick={() => toggleShowPassword('confirmNewPassword')} edge="end">
                      {showConfirmNewPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            </div>
          </Grid>
        </Grid>
        <Grid item xs={12} style={{ paddingTop: '20px' }}>
          <Button type="submit" variant="contained" color="primary">
            Save Password
          </Button>
        </Grid>
      </Form>
    </Formik>
  );
};

ProfilePasswordForm.propTypes = {
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ProfilePasswordForm;
