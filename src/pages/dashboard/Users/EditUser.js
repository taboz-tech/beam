import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, MenuItem, FormControl, InputLabel, Select } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const EditUserForm = ({ userDetails, onClose }) => {
  const [user, setUser] = useState({
    firstname: userDetails.firstname,
    lastname: userDetails.lastname,
    email: userDetails.email,
    roles: userDetails.roles,
    mobile: userDetails.mobile,
    gender: userDetails.gender
  });

  const [errors, setErrors] = useState({
    firstname: '',
    lastname: '',
    email: '',
    mobile: '',
    gender: '',
    roles: ''
  });

  useEffect(() => {
    // Reset errors when userDetails change
    if (userDetails) {
      setErrors({
        firstname: '',
        lastname: '',
        email: '',
        mobile: '',
        gender: '',
        roles: ''
      });
      setUser({
        firstname: userDetails.firstname,
        lastname: userDetails.lastname,
        email: userDetails.email,
        roles: userDetails.roles,
        mobile: userDetails.mobile,
        gender: userDetails.gender
      });
    }
  }, [userDetails]);

  const resetErrors = () => {
    setErrors({
      firstname: '',
      lastname: '',
      email: '',
      mobile: '',
      gender: '',
      roles: ''
    });
  };

  const validationSchema = Yup.object().shape({
    firstname: Yup.string().required('First Name is required'),
    lastname: Yup.string().required('Last Name is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    mobile: Yup.string().required('Mobile is required'),
    gender: Yup.string().required('Gender is required'),
    roles: Yup.mixed()
      .test('is-string-or-array', 'Roles must be a string or an array of strings', (value) => {
        if (typeof value === 'string') {
          return value.trim().length > 0;
        } else if (Array.isArray(value)) {
          return value.every((role) => typeof role === 'string' && role.trim().length > 0);
        }
        return false; // Invalid type
      })
      .required('Roles are required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));
    resetErrors();
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'User Updated!',
      icon: 'success'
    });
  };

  const sessionError = (errorMessage) => {
    Swal.fire({
      title: 'Error!',
      text: errorMessage,
      icon: 'error'
    });
  };

  const handleSubmit = async () => {
    try {
      console.log('the roles are ', user.roles);
      await validationSchema.validate(user, { abortEarly: false });

      const data = {
        firstname: user.firstname,
        lastname: user.lastname,
        gender: user?.gender,
        mobile: user.mobile,
        roles: user?.roles,
        email: user.email
      };

      const response = await axiosInstance.put(`users/${userDetails._id}`, data);
      if (response.status === 200) {
        sessionSuccess();
        onClose();
      }
    } catch (error) {
      if (error.name === 'ValidationError') {
        const newErrors = {};

        error.inner.forEach((e) => {
          newErrors[e.path] = e.message;
        });

        setErrors(newErrors);
      } else {
        if (error.response.status === 409) {
          sessionError(error.response.data.message);
        } else if (error.response.status === 400) {
          console.error(error.response.data);
          sessionError('Oops, something went wrong!');
        } else {
          // Handle other response codes as needed
          sessionError('Oops, something went wrong!');
          console.log(error);
        }
      }
    }
  };

  const paperStyle = {
    padding: 20,
    width: 400,
    margin: '20px auto'
  };

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Edit User</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            name="firstname"
            value={user.firstname}
            onChange={handleChange}
            error={Boolean(errors.firstname)}
            helperText={errors.firstname}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Surname"
            variant="outlined"
            fullWidth
            name="lastname"
            value={user.lastname}
            onChange={handleChange}
            error={Boolean(errors.lastname)}
            helperText={errors.lastname}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            name="email"
            value={user.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Gender</InputLabel>
            <Select
              name="gender"
              value={user.gender}
              onChange={handleChange}
              label="Gender"
              error={Boolean(errors.gender)}
              helperText={errors.gender}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Mobile"
            variant="outlined"
            fullWidth
            name="mobile"
            type="text"
            value={user.mobile}
            onChange={handleChange}
            error={Boolean(errors.mobile)}
            helperText={errors.mobile}
          />
        </Grid>
        <Grid item xs={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Roles</InputLabel>
            <Select
              name="roles"
              value={user.roles}
              onChange={handleChange}
              label="Roles"
              error={Boolean(errors.roles)}
              helperText={errors.roles}
            >
              <MenuItem value="user">User</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="auditor">Auditor</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" fullWidth onClick={handleSubmit}>
            Confirm
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

EditUserForm.propTypes = {
  userDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default EditUserForm;
