import React from 'react';
import { Formik, Form, Field } from 'formik';
import { TextField, Button, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const ProfilePersonalForm = ({ initialValues, onSubmit }) => {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      <Form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="h6">Personal Information</Typography>
            <Field as={TextField} name="firstname" label="First Name" variant="outlined" fullWidth margin="normal" />
            <Field as={TextField} name="lastname" label="Last Name" variant="outlined" fullWidth margin="normal" />
            <Field as={TextField} name="email" label="Email" variant="outlined" fullWidth margin="normal" disabled />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Field as={TextField} name="mobile" label="Mobile" variant="outlined" fullWidth margin="normal" />
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" color="primary">
          Save Changes
        </Button>
      </Form>
    </Formik>
  );
};

ProfilePersonalForm.propTypes = {
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ProfilePersonalForm;
