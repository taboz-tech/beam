import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const EditDistrictForm = ({ districtDetails, onClose }) => {
  const [district, setDistrict] = useState({
    name: districtDetails.name,
    region: districtDetails.region,
    province: districtDetails.province,
    status: districtDetails.status
  });

  const [errors, setErrors] = useState({
    name: '',
    region: '',
    province: '',
    status: ''
  });

  useEffect(() => {
    // Reset errors when districtDetails change
    if (districtDetails) {
      setErrors({
        name: '',
        region: '',
        province: '',
        status: ''
      });
      setDistrict({
        name: districtDetails.name,
        region: districtDetails.region,
        province: districtDetails.province,
        status: districtDetails.status
      });
    }
  }, [districtDetails]);

  const resetErrors = () => {
    setErrors({
      name: '',
      region: '',
      province: '',
      status: ''
    });
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('District name is required'),
    region: Yup.string().required('Region is required'),
    province: Yup.string().required('Province is required'),
    status: Yup.string().required('Status is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setDistrict((prevRequest) => ({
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
      text: 'District Updated!',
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
      await validationSchema.validate(district, { abortEarly: false });

      const data = {
        name: district.name,
        region: district.region,
        province: district.province,
        status: district.status
      };

      const response = await axiosInstance.put(`districts/${districtDetails._id}`, data);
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
        if (error.response && error.response.status === 409) {
          sessionError(error.response.data.error);
        } else if (error.response && error.response.status === 400) {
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
          <Typography variant="h6">Edit District</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="District Name"
            variant="outlined"
            fullWidth
            name="name"
            value={district.name}
            onChange={handleChange}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Region"
            variant="outlined"
            fullWidth
            name="region"
            value={district.region}
            onChange={handleChange}
            error={Boolean(errors.region)}
            helperText={errors.region}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Province"
            variant="outlined"
            fullWidth
            name="province"
            value={district.province}
            onChange={handleChange}
            error={Boolean(errors.province)}
            helperText={errors.province}
          />
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Status</InputLabel>
            <Select name="status" value={district.status} onChange={handleChange} label="Status" error={Boolean(errors.status)}>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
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

EditDistrictForm.propTypes = {
  districtDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default EditDistrictForm;
