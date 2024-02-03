import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const EditPackageForm = ({ packageDetails, onClose }) => {
  const [packagy, setPackage] = useState({
    senderName: packageDetails.senderName,
    senderPhone: packageDetails.senderPhone,
    senderAddress: packageDetails.senderAddress,
    recipientName: packageDetails.recipientName,
    recipientPhone: packageDetails.recipientPhone,
    recipientAddress: packageDetails.recipientAddress,
    senderLocation: packageDetails.senderLocation,
    recipientLocation: packageDetails.recipientLocation,
    additionalNotes: packageDetails.additionalNotes,
    weight: packageDetails.weight.toString(),
    packageDescription: packageDetails.packageDescription
  });

  const [errors, setErrors] = useState({
    senderName: '',
    senderPhone: '',
    senderAddress: '',
    recipientName: '',
    recipientPhone: '',
    recipientAddress: '',
    senderLocation: '',
    recipientLocation: '',
    additionalNotes: '',
    weight: '',
    packageDescription: ''
  });

  useEffect(() => {
    // Reset errors when packageDetails change
    setErrors({
      senderName: '',
      senderPhone: '',
      senderAddress: '',
      recipientName: '',
      recipientPhone: '',
      recipientAddress: '',
      senderLocation: '',
      recipientLocation: '',
      additionalNotes: '',
      weight: '',
      packageDescription: ''
    });

    // Update package state
    setPackage({
      senderName: packageDetails.senderName,
      senderPhone: packageDetails.senderPhone,
      senderAddress: packageDetails.senderAddress,
      recipientName: packageDetails.recipientName,
      recipientPhone: packageDetails.recipientPhone,
      recipientAddress: packageDetails.recipientAddress,
      senderLocation: packageDetails.senderLocation,
      recipientLocation: packageDetails.recipientLocation,
      additionalNotes: packageDetails.additionalNotes || '',
      weight: packageDetails.weight.toString(),
      packageDescription: packageDetails.packageDescription
    });
  }, [packageDetails]);

  const resetErrors = () => {
    setErrors({
      senderName: '',
      senderPhone: '',
      senderAddress: '',
      recipientName: '',
      recipientPhone: '',
      recipientAddress: '',
      senderLocation: '',
      recipientLocation: '',
      additionalNotes: '',
      weight: '',
      packageDescription: ''
    });
  };

  const validationSchema = Yup.object().shape({
    senderName: Yup.string().required('Sender Name is required'),
    senderPhone: Yup.string().required('Sender Phone is required'),
    senderAddress: Yup.string().required('Sender Address is required'),
    recipientName: Yup.string().required('Recipient Name is required'),
    recipientPhone: Yup.string().required('Recipient Phone is required'),
    recipientAddress: Yup.string().required('Recipient Address is required'),
    senderLocation: Yup.string().required('Sender Location is required'),
    recipientLocation: Yup.string().required('Recipient Location is required'),
    additionalNotes: Yup.string(),
    weight: Yup.string().required('Weight is required'),
    packageDescription: Yup.string().required('Package Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPackage((prevRequest) => ({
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
      text: 'Package Updated!',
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
      await validationSchema.validate(packagy, { abortEarly: false });

      const data = {
        senderName: packagy.senderName,
        senderPhone: packagy.senderPhone,
        senderAddress: packagy.senderAddress,
        recipientName: packagy.recipientName,
        recipientPhone: packagy.recipientPhone,
        recipientAddress: packagy.recipientAddress,
        senderLocation: packagy.senderLocation,
        recipientLocation: packagy.recipientLocation,
        additionalNotes: packagy.additionalNotes || '',
        weight: Number(packagy.weight),
        packageDescription: packagy.packageDescription
      };

      const response = await axiosInstance.patch(`packages/${packageDetails._id}`, data);
      if (response.status === 200) {
        sessionSuccess();
        setPackage({
          senderName: '',
          senderPhone: '',
          senderAddress: '',
          recipientName: '',
          recipientPhone: '',
          recipientAddress: '',
          senderLocation: '',
          recipientLocation: '',
          additionalNotes: '',
          weight: '',
          packageDescription: ''
        });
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
          <Typography variant="h6">Edit Package</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Sender Name"
            variant="outlined"
            fullWidth
            name="senderName"
            value={packagy.senderName}
            onChange={handleChange}
            error={Boolean(errors.senderName)}
            helperText={errors.senderName}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Sender Address"
            variant="outlined"
            fullWidth
            name="senderAddress"
            value={packagy.senderAddress}
            onChange={handleChange}
            error={Boolean(errors.senderAddress)}
            helperText={errors.senderAddress}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Recipient Name"
            variant="outlined"
            fullWidth
            name="recipientName"
            value={packagy.recipientName}
            onChange={handleChange}
            error={Boolean(errors.recipientName)}
            helperText={errors.recipientName}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Recipient Address"
            variant="outlined"
            fullWidth
            name="recipientAddress"
            value={packagy.recipientAddress}
            onChange={handleChange}
            error={Boolean(errors.recipientAddress)}
            helperText={errors.recipientAddress}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="From"
            variant="outlined"
            fullWidth
            name="senderLocation"
            value={packagy.senderLocation}
            onChange={handleChange}
            error={Boolean(errors.senderLocation)}
            helperText={errors.senderLocation}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="To"
            variant="outlined"
            fullWidth
            name="recipientLocation"
            value={packagy.recipientLocation}
            onChange={handleChange}
            error={Boolean(errors.recipientLocation)}
            helperText={errors.recipientLocation}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Package Description"
            variant="outlined"
            fullWidth
            name="packageDescription"
            value={packagy.packageDescription}
            onChange={handleChange}
            error={Boolean(errors.packageDescription)}
            helperText={errors.packageDescription}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Additional Notes"
            variant="outlined"
            fullWidth
            multiline
            rows={2}
            name="additionalNotes"
            value={packagy.additionalNotes}
            onChange={handleChange}
            error={Boolean(errors.additionalNotes)}
            helperText={errors.additionalNotes}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Sender Phone"
            variant="outlined"
            fullWidth
            name="senderPhone"
            value={packagy.senderPhone}
            onChange={handleChange}
            error={Boolean(errors.senderPhone)}
            helperText={errors.senderPhone}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Recipient Phone"
            variant="outlined"
            fullWidth
            name="recipientPhone"
            value={packagy.recipientPhone}
            onChange={handleChange}
            error={Boolean(errors.recipientPhone)}
            helperText={errors.recipientPhone}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Weight"
            variant="outlined"
            fullWidth
            name="weight"
            value={packagy.weight}
            onChange={handleChange}
            error={Boolean(errors.weight)}
            helperText={errors.weight}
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

EditPackageForm.propTypes = {
  packageDetails: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired
};

export default EditPackageForm;
