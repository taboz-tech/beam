import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, FormControl, InputLabel, MenuItem, Select, InputAdornment } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

function UpdateExpense({ expenseDetails, onClose }) {
  const [allCategories, setAllCategories] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get('expenseCategories');
        setAllCategories(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  const [expense, setExpense] = useState({
    name: expenseDetails.name,
    category: expenseDetails.category,
    amount: expenseDetails.amount,
    description: expenseDetails.description || ''
  });

  const [errors, setErrors] = useState({
    name: '',
    category: '',
    amount: '',
    description: ''
  });

  useEffect(() => {
    // Reset errors when expenseDetails change
    setErrors({
      name: '',
      category: '',
      amount: '',
      description: ''
    });

    // Update Expense state
    setExpense({
      name: expenseDetails.name,
      category: expenseDetails.category,
      amount: expenseDetails.amount,
      description: expenseDetails.description || ''
    });
  }, [expenseDetails]);

  const resetErrors = () => {
    setErrors({
      name: '',
      category: '',
      amount: '',
      description: ''
    });
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    category: Yup.string().required('Category is required'),
    amount: Yup.number().typeError('Amount must be a number').positive('Amount must be a positive number').required('Amount is required'),
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setExpense((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));
    resetErrors();
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  UpdateExpense.propTypes = {
    expenseDetails: PropTypes.object,
    onClose: PropTypes.func.isRequired
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Expense Updated!',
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

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(expense, { abortEarly: false });

      const data = {
        name: expense.name,
        amount: Number(expense?.amount),
        category: expense.category,
        description: expense.description
      };

      const response = await axiosInstance.put(`expenses/${expenseDetails._id}`, data);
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
          <Typography variant="h6">Edit Expense</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Name"
            variant="outlined"
            fullWidth
            name="name"
            value={expense.name}
            onChange={handleChange}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Amount"
            variant="outlined"
            fullWidth
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            error={Boolean(errors.amount)}
            helperText={errors.amount}
            InputProps={{
              startAdornment: <InputAdornment position="start">$</InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined" error={Boolean(errors.category)}>
            <InputLabel>Category</InputLabel>
            <Select name="category" value={String(expense.category || '')} onChange={handleChange} label="Category">
              {allCategories.map((category) => (
                <MenuItem key={category.name} value={category.name}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>
            {Boolean(errors.category) && (
              <Typography variant="caption" color="error">
                {errors.category}
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Description"
            variant="outlined"
            fullWidth
            name="description"
            value={expense.description}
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

export default UpdateExpense;
