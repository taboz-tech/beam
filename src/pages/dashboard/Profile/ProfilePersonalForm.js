import React from 'react';
import { Formik } from 'formik';
import { Button, Grid, InputLabel, OutlinedInput, Stack, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  firstname: Yup.string().required('First Name is required'),
  lastname: Yup.string().required('Last Name is required'),
  email: Yup.string().email('Invalid email address').required('Email is required'),
  mobile: Yup.string().required('Mobile is required')
});

const ProfilePersonalForm = ({ initialValues, onSubmit }) => {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit} validationSchema={validationSchema}>
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <Typography variant="h6" mb={2}>
            Personal Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Stack spacing={2}>
                <div>
                  <InputLabel htmlFor="firstname">First Name</InputLabel>
                  <OutlinedInput
                    id="firstname"
                    name="firstname"
                    label="First Name"
                    fullWidth
                    margin="normal"
                    value={values.firstname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={Boolean(touched.firstname && errors.firstname)}
                  />
                  {touched.firstname && errors.firstname && (
                    <Typography variant="body2" color="error">
                      {errors.firstname}
                    </Typography>
                  )}
                </div>
                <div>
                  <InputLabel htmlFor="email">Email</InputLabel>
                  <OutlinedInput
                    id="email"
                    name="email"
                    label="Email"
                    fullWidth
                    margin="normal"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={Boolean(touched.email && errors.email)}
                  />
                  {touched.email && errors.email && (
                    <Typography variant="body2" color="error">
                      {errors.email}
                    </Typography>
                  )}
                </div>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Stack spacing={2}>
                <div>
                  <InputLabel htmlFor="lastname">Last Name</InputLabel>
                  <OutlinedInput
                    id="lastname"
                    name="lastname"
                    label="Last Name"
                    fullWidth
                    margin="normal"
                    value={values.lastname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={Boolean(touched.lastname && errors.lastname)}
                  />
                  {touched.lastname && errors.lastname && (
                    <Typography variant="body2" color="error">
                      {errors.lastname}
                    </Typography>
                  )}
                </div>
                <div>
                  <InputLabel htmlFor="mobile">Mobile</InputLabel>
                  <OutlinedInput
                    id="mobile"
                    name="mobile"
                    label="Mobile"
                    fullWidth
                    margin="normal"
                    value={values.mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={Boolean(touched.mobile && errors.mobile)}
                  />
                  {touched.mobile && errors.mobile && (
                    <Typography variant="body2" color="error">
                      {errors.mobile}
                    </Typography>
                  )}
                </div>
              </Stack>
            </Grid>
          </Grid>
          <Grid item xs={12} style={{ paddingTop: '20px' }}>
            <Button type="submit" variant="contained" color="primary" mt={5}>
              Save Changes
            </Button>
          </Grid>
        </form>
      )}
    </Formik>
  );
};

ProfilePersonalForm.propTypes = {
  initialValues: PropTypes.object.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ProfilePersonalForm;
