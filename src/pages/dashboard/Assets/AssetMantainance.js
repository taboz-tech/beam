import React, { useState } from 'react';
import Swal from 'sweetalert2';
import PropTypes from 'prop-types';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';

function AssetMaintenance({ assetDetails }) {
  const [assetMaintenance, setAssetMaintenance] = useState({
    description: ''
  });

  const [errors, setErrors] = useState({
    description: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAssetMaintenance((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Maintenance Successful!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Oops, something went wrong!',
      icon: 'error'
    });
  };

  AssetMaintenance.propTypes = {
    assetDetails: PropTypes.any
  };

  const validationSchema = Yup.object().shape({
    description: Yup.string().required('Description is required')
  });

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(assetMaintenance, { abortEarly: false });
      const data = {
        name: assetDetails?.name,
        serialNumber: assetDetails?.serialNumber,
        description: assetMaintenance.description
      };
      const response = await axiosInstance.post('/assetMaintenance', data);
      if (response.status === 201) {
        sessionSuccess();
        setAssetMaintenance({
          description: ''
        });
      }
    } catch (error) {
      console.log(error);
      sessionError();
      if (error.name === 'ValidationError') {
        const newErrors = {};
        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });
        setErrors(newErrors);
      }
    }
  };

  const paperStyle = {
    border: '0.5px solid lightgrey',
    padding: '10px'
  };

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Maintain Asset</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            name="description"
            value={assetMaintenance.description}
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

export default AssetMaintenance;
