import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

const EditItemForm = ({ itemDetails, onClose }) => {
  const roles = useSelector((state) => state.auth.role);
  const [item, setItem] = useState({
    code: itemDetails.code,
    name: itemDetails.name,
    quantity: itemDetails.quantity.toString(),
    unitPrice: itemDetails.unitPrice.toString(),
    description: itemDetails.description || '',
    cost: itemDetails.cost.toString()
  });

  const [errors, setErrors] = useState({
    code: '',
    name: '',
    quantity: '',
    unitPrice: '',
    cost: '',
    description: ''
  });

  useEffect(() => {
    // Reset errors when itemDetails change
    setErrors({
      code: '',
      name: '',
      quantity: '',
      unitPrice: '',
      cost: '',
      description: ''
    });

    // Update item state
    setItem({
      code: itemDetails.code,
      name: itemDetails.name,
      quantity: itemDetails.quantity.toString(),
      unitPrice: itemDetails.unitPrice.toString(),
      description: itemDetails.description || '',
      cost: itemDetails.cost.toString()
    });
  }, [itemDetails]);

  const resetErrors = () => {
    setErrors({
      code: '',
      name: '',
      quantity: '',
      unitPrice: '',
      cost: '',
      description: ''
    });
  };

  const validationSchema = Yup.object().shape({
    code: Yup.string().required('Item Code is required'),
    name: Yup.string().required('Item Name is required'),
    quantity: Yup.number().required('Available Quantity is required').integer('Must be an integer').typeError('Must be an integer'),
    unitPrice: Yup.number().required('Item Price is required').positive('Must be a positive number').typeError('Must be a number'),
    cost: Yup.number().required('Cost is required').positive('Must be a positive number').typeError('Must be a number'),
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setItem((prevRequest) => ({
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
      text: 'Item Updated!',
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
      await validationSchema.validate(item, { abortEarly: false });

      const data = {
        code: item.code,
        name: item.name,
        quantity: Number(item?.quantity),
        unitPrice: Number(item.unitPrice),
        description: item.description,
        cost: Number(item.cost)
      };

      const response = await axiosInstance.put(`items/${itemDetails._id}`, data);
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
        }
      }
    }
  };

  const paperStyle = {
    padding: 20,
    width: 400,
    margin: '20px auto'
  };
  const isAdmin = roles.includes('admin');

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Edit Item</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Item Code"
            variant="outlined"
            fullWidth
            name="code"
            value={item.code}
            onChange={handleChange}
            error={Boolean(errors.code)}
            helperText={errors.code}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Item Name"
            variant="outlined"
            fullWidth
            name="name"
            value={item.name}
            onChange={handleChange}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            name="description"
            value={item.description}
            onChange={handleChange}
            error={Boolean(errors.description)}
            helperText={errors.description}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Available Quantity"
            variant="outlined"
            fullWidth
            name="quantity"
            type="number"
            value={item.quantity}
            onChange={handleChange}
            error={Boolean(errors.quantity)}
            helperText={errors.quantity}
            disabled={!isAdmin}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Item Price"
            variant="outlined"
            fullWidth
            name="unitPrice"
            type="text"
            value={item.unitPrice}
            onChange={handleChange}
            error={Boolean(errors.unitPrice)}
            helperText={errors.unitPrice}
            disabled={!isAdmin}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            label="Cost"
            variant="outlined"
            fullWidth
            name="cost"
            type="number"
            value={item.cost}
            onChange={handleChange}
            error={Boolean(errors.cost)}
            helperText={errors.cost}
            disabled={!isAdmin}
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

EditItemForm.propTypes = {
  itemDetails: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired
};

export default EditItemForm;
