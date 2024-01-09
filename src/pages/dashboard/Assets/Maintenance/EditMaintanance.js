import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

function EditMaintanance({ mantenanceDetails, onClose }) {
  const [mantenance, setMantenance] = useState({
    description: mantenanceDetails.description || ''
  });

  const [errors, setErrors] = useState({
    description: ''
  });

  useEffect(() => {
    // Reset errors when mantenanceDetails change
    setErrors({
      description: ''
    });

    // Update mantenance state
    setMantenance({
      description: mantenanceDetails.description || ''
    });
  }, [mantenanceDetails]);

  const resetErrors = () => {
    setErrors({
      description: ''
    });
  };

  const validationSchema = Yup.object().shape({
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMantenance((prevRequest) => ({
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
      text: 'Maintenance Updated!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Opps something went wrong!',
      icon: 'error'
    });
  };

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(mantenance, { abortEarly: false });

      const data = {
        description: mantenance.description
      };

      const response = await axiosInstance.put(`assetMaintenance/${mantenanceDetails._id}`, data);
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
        console.log(error);
        sessionError();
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
          <Typography variant="h6">Edit Maintanance</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            name="description"
            value={mantenance.description}
            onChange={handleChange}
            error={Boolean(errors.description)}
            helperText={errors.description}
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
}

EditMaintanance.propTypes = {
  mantenanceDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};
export default EditMaintanance;
