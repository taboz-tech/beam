import React, { useState } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import { useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';

function AddItem() {
  const userId = useSelector((state) => state.auth.userId);

  const [item, setItem] = useState({
    userId: userId,
    code: '',
    name: '',
    quantity: '',
    unitPrice: '',
    description: '',
    cost: ''
  });

  const [errors, setErrors] = useState({
    code: '',
    name: '',
    quantity: '',
    unitPrice: '',
    cost: '',
    description: ''
  });

  const validationSchema = Yup.object().shape({
    code: Yup.string().required('Item Code is required'),
    name: Yup.string().required('Item Name is required'),
    quantity: Yup.number().required('Available Quantity is required').integer().typeError('Must be a positive number'),
    unitPrice: Yup.number().required('Item Price is required').integer().typeError('Must be a positive number'),
    cost: Yup.number().required('Cost is required').integer().typeError('Must be a positive number'),
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setItem((prevRequest) => ({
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
      text: 'Item Added!',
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
        cost: item.cost
      };

      const response = await axiosInstance.post('items', data);
      if (response.status === 201) {
        sessionSuccess();

        setItem({
          userId: userId,
          code: '',
          name: '',
          quantity: '',
          unitPrice: '',
          description: '',
          cost: ''
        });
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
          <Typography variant="h6">Add Item</Typography>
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

export default AddItem;
