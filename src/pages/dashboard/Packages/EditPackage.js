import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, InputAdornment } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const EditPackageForm = ({ packageDetails, onClose }) => {
  const [packagy, setPackage] = useState({
    senderPhone: packageDetails.senderPhone,
    recipientPhone: packageDetails.recipientPhone,
    senderLocation: packageDetails.senderLocation,
    recipientLocation: packageDetails.recipientLocation,
    additionalNotes: packageDetails.additionalNotes,
    weight: packageDetails.weight.toString(),
    packageDescription: packageDetails.packageDescription,
    price: packageDetails.price,
    currency: packageDetails.currency
  });

  const [errors, setErrors] = useState({
    senderPhone: '',
    recipientPhone: '',
    senderLocation: '',
    recipientLocation: '',
    additionalNotes: '',
    weight: '',
    packageDescription: '',
    price: '',
    currency: ''
  });

  useEffect(() => {
    // Reset errors when packageDetails change
    setErrors({
      senderPhone: '',
      recipientPhone: '',
      senderLocation: '',
      recipientLocation: '',
      additionalNotes: '',
      weight: '',
      packageDescription: '',
      price: '',
      currency: ''
    });

    // Update package state
    setPackage({
      senderPhone: packageDetails.senderPhone,
      recipientPhone: packageDetails.recipientPhone,
      senderLocation: packageDetails.senderLocation,
      recipientLocation: packageDetails.recipientLocation,
      additionalNotes: packageDetails.additionalNotes || '',
      weight: packageDetails.weight.toString(),
      packageDescription: packageDetails.packageDescription,
      price: packageDetails.price,
      currency: packageDetails.currency
    });
  }, [packageDetails]);

  const resetErrors = () => {
    setErrors({
      senderPhone: '',
      recipientPhone: '',
      senderLocation: '',
      recipientLocation: '',
      additionalNotes: '',
      weight: '',
      packageDescription: '',
      price: '',
      currency: ''
    });
  };

  const validationSchema = Yup.object().shape({
    senderPhone: Yup.string().required('Sender Phone is required'),
    recipientPhone: Yup.string().required('Recipient Phone is required'),
    senderLocation: Yup.string().required('Sender Location is required'),
    recipientLocation: Yup.string().required('Recipient Location is required'),
    additionalNotes: Yup.string(),
    weight: Yup.string().required('Weight is required'),
    packageDescription: Yup.string().required('Package Description is required'),
    price: Yup.number().required('Price is required').positive('Price must be positive')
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
        senderPhone: packagy.senderPhone,
        recipientPhone: packagy.recipientPhone,
        senderLocation: packagy.senderLocation,
        recipientLocation: packagy.recipientLocation,
        additionalNotes: packagy.additionalNotes || '',
        weight: Number(packagy.weight),
        packageDescription: packagy.packageDescription,
        price: Number(packagy.price),
        currency: packagy.currency
      };

      const response = await axiosInstance.patch(`packages/${packageDetails._id}`, data);
      if (response.status === 200) {
        sessionSuccess();
        setPackage({
          senderPhone: '',
          recipientPhone: '',
          senderLocation: '',
          recipientLocation: '',
          additionalNotes: '',
          weight: '',
          packageDescription: '',
          price: '',
          currency: ''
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

  const currencies = [
    {
      value: 'USD',
      label: '$ USD'
    }
  ];

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Edit Package</Typography>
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
            label="Price"
            variant="outlined"
            fullWidth
            name="price"
            value={packagy.price}
            onChange={handleChange}
            error={Boolean(errors.price)}
            helperText={errors.price}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <select
                    value={packagy.currency}
                    onChange={(e) => setPackage((prev) => ({ ...prev, currency: e.target.value }))}
                    style={{ backgroundColor: 'transparent', border: 'none', outline: 'none' }}
                  >
                    {currencies.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </InputAdornment>
              )
            }}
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
