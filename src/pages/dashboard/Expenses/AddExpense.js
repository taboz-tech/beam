import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, MenuItem, FormControl, InputLabel, Select, InputAdornment } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

function AddExpense({ onAdd, onClose }) {
  const [categories, setCategories] = useState([]);
  const [expense, setExpense] = useState({
    name: '',
    category: '',
    amount: '',
    description: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    category: '',
    amount: '',
    description: ''
  });
  const [selectedCategory, setSelectedCategory] = useState('');
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('expenseCategories');
        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    category: Yup.string().required('Category is required'),
    amount: Yup.number().typeError('Amount must be a number').positive('Amount must be a positive number').required('Amount is required'),
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'category') {
      setSelectedCategory(value);
    }
    setExpense((prevExpense) => ({
      ...prevExpense,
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
      text: 'Expense Added!',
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
        category: selectedCategory,
        amount: Number(expense.amount),
        description: expense.description
      };

      const response = await axiosInstance.post('expenses', data);
      if (response.status === 201) {
        sessionSuccess();
        onClose();
        onAdd();

        setExpense({
          name: '',
          category: '',
          amount: '',
          description: ''
        });
        setSelectedCategory('');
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
          <Typography variant="h6">Add Expense</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Expense Name"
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
          <FormControl fullWidth variant="outlined" error={Boolean(errors.category)}>
            <InputLabel>Categories</InputLabel>
            <Select name="category" value={selectedCategory} onChange={handleChange} label="Categories">
              {categories.map((category) => (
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
            label="Amount"
            variant="outlined"
            fullWidth
            type="number"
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
AddExpense.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddExpense;
