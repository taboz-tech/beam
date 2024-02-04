import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import PropTypes from 'prop-types';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import { Autocomplete } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';

function PackageAssignment({ packageDetails, onClose }) {
  const [packageAssignment, setPackageAssignment] = useState({
    additionalDetails: '',
    assignedTo: null
  });

  const [errors, setErrors] = useState({
    additionalDetails: '',
    assignedTo: ''
  });

  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch users from the backend and set the state
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error('Error fetching users:', error);
      });
  }, []);

  const handleChange = (event, value) => {
    setPackageAssignment((prevState) => ({
      ...prevState,
      assignedTo: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      assignedTo: ''
    }));
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Package Assignment Successful!',
      icon: 'success'
    });
    onClose();
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Oops, something went wrong!',
      icon: 'error'
    });
  };

  PackageAssignment.propTypes = {
    packageDetails: PropTypes.any,
    onClose: PropTypes.func.isRequired
  };

  const validationSchema = Yup.object().shape({
    assignedTo: Yup.object().shape({
      _id: Yup.string().required('Assigned User is required'),
      firstname: Yup.string(),
      lastname: Yup.string()
    })
  });

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(packageAssignment, { abortEarly: false });
      const { firstname, lastname, _id } = packageAssignment.assignedTo;
      const data = {
        packageId: packageDetails?._id,
        additionalDetails: packageAssignment.additionalDetails,
        assignedTo: _id,
        assignedToFullName: `${firstname} ${lastname}`
      };
      const response = await axiosInstance.post('/assignment', data);
      if (response.status === 201) {
        sessionSuccess();
        setPackageAssignment({
          additionalDetails: '',
          assignedTo: null
        });
      }
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data && error.response.data.error === 'Package is already assigned to someone.') {
        Swal.fire({
          title: 'Alert!',
          text: 'Package is already assigned to someone.',
          icon: 'warning'
        });
      } else {
        sessionError();
        if (error.name === 'ValidationError') {
          const newErrors = {};
          error.inner.forEach((err) => {
            newErrors[err.path] = err.message;
          });
          setErrors(newErrors);
        }
      }
    }
  };

  const paperStyle = {
    border: '0.5px solid lightgrey',
    padding: '10px'
  };

  return (
    <>
      <Paper elevation={3} style={paperStyle}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="h6">Package Assignment</Typography>
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Additional Details"
              variant="outlined"
              fullWidth
              name="additionalDetails"
              value={packageAssignment.additionalDetails}
              onChange={(e) =>
                setPackageAssignment({
                  ...packageAssignment,
                  additionalDetails: e.target.value
                })
              }
              error={Boolean(errors.additionalDetails)}
              helperText={errors.additionalDetails}
            />
          </Grid>
          <Grid item xs={12}>
            <Autocomplete
              options={users}
              getOptionLabel={(option) => `${option.firstname} ${option.lastname}`}
              value={packageAssignment.assignedTo}
              onChange={handleChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Assigned To"
                  variant="outlined"
                  fullWidth
                  error={Boolean(errors.assignedTo)}
                  helperText={errors.assignedTo}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" color="primary" fullWidth onClick={handleSubmit}>
              Confirm
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <img
        style={{
          zIndex: 10,
          maxWidth: 100,
          display: 'block',
          margin: '50px auto'
        }}
        src={avatar1}
        alt="hotCourier"
      />
    </>
  );
}

export default PackageAssignment;
