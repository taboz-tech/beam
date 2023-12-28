import React from 'react';
import { Formik, Form, Field } from 'formik';
import { TextField, Button, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const ProfilePasswordForm = ({ initialValues, onSubmit }) => {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      <Form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="h6">Change Password</Typography>
            <Field as={TextField} name="oldPassword" label="Old Password" type="password" variant="outlined" fullWidth margin="normal" />
            <Field as={TextField} name="newPassword" label="New Password" type="password" variant="outlined" fullWidth margin="normal" />
            <Field
              as={TextField}
              name="confirmNewPassword"
              label="Confirm New Password"
              type="password"
              variant="outlined"
              fullWidth
              margin="normal"
            />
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
