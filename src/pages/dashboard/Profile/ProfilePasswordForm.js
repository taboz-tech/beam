import React from 'react';
import { Formik, Form, Field } from 'formik';
import { Button, Grid, InputLabel, OutlinedInput, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const ProfilePasswordForm = ({ initialValues, onSubmit }) => {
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
                type="password"
                label="Old Password"
                id="oldPassword"
                fullWidth
                margin="normal"
              />
            </div>
            <div>
              <InputLabel htmlFor="newPassword">New Password</InputLabel>
              <Field
                as={OutlinedInput}
                name="newPassword"
                type="password"
                label="New Password"
                id="newPassword"
                fullWidth
                margin="normal"
              />
            </div>
            <div>
              <InputLabel htmlFor="confirmNewPassword">Confirm New Password</InputLabel>
              <Field
                as={OutlinedInput}
                name="confirmNewPassword"
                type="password"
                label="Confirm New Password"
                id="confirmNewPassword"
                fullWidth
                margin="normal"
              />
            </div>
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" color="primary">
          Save Password
        </Button>
      </Form>
    </Formik>
  );
};

ProfilePasswordForm.propTypes = {
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ProfilePasswordForm;
