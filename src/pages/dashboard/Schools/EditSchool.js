import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const EditSchoolForm = ({ schoolDetails, onClose }) => {
  const [school, setSchool] = useState({
    name: schoolDetails.name,
    email: schoolDetails.email,
    contactNumber: schoolDetails.contactNumber,
    principal: schoolDetails.principal,
    address: schoolDetails.address
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    contactNumber: '',
    principal: '',
    address: ''
  });

  useEffect(() => {
    // Reset errors when schoolDetails change
    if (schoolDetails) {
      setErrors({
        name: '',
        email: '',
        contactNumber: '',
        principal: '',
        address: ''
      });

      setSchool({
        name: schoolDetails.name,
        email: schoolDetails.email,
        contactNumber: schoolDetails.contactNumber,
        principal: schoolDetails.principal,
        address: schoolDetails.address
      });
    }
  }, [schoolDetails]);

  const resetErrors = () => {
    setErrors({
      name: '',
      email: '',
      contactNumber: '',
      principal: '',
      address: ''
    });
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    contactNumber: Yup.string().required('Contact Number is required'),
    principal: Yup.string().required('Principal are required'),
    address: Yup.string().required('Address is require')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSchool((prevRequest) => ({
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
      text: 'School Updated!',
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
      await validationSchema.validate(school, { abortEarly: false });

      const data = {
        name: school.name,
        principal: school.principal,
        contactNumber: school.contactNumber,
        email: school.email,
        address: school.address
      };

      const response = await axiosInstance.put(`schools/${schoolDetails._id}`, data);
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
          <Typography variant="h6">Edit School</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            name="name"
            value={school.name}
            onChange={handleChange}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Mobile"
            variant="outlined"
            fullWidth
            name="contactNumber"
            value={school.contactNumber}
            onChange={handleChange}
            error={Boolean(errors.contactNumber)}
            helperText={errors.contactNumber}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            name="email"
            value={school.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Principal"
            variant="outlined"
            fullWidth
            name="principal"
            value={school.principal}
            onChange={handleChange}
            error={Boolean(errors.principal)}
            helperText={errors.principal}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Address"
            variant="outlined"
            fullWidth
            name="address"
            type="text"
            value={school.address}
            onChange={handleChange}
            error={Boolean(errors.address)}
            helperText={errors.address}
          />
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

EditSchoolForm.propTypes = {
  schoolDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default EditSchoolForm;
