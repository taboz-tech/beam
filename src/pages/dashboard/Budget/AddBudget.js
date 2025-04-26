import React, { useState } from 'react';
import { Button, TextField, Grid, Typography, Paper, Select, MenuItem, FormControl, InputLabel, InputAdornment } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

function AddBudget({ onAdd, onClose }) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => (currentYear + i).toString());

  const [budget, setBudget] = useState({
    fiscalYear: currentYear.toString(),
    category: '',
    amount: '',
    description: '',
    status: 'pending'
  });

  const [errors, setErrors] = useState({
    fiscalYear: '',
    category: '',
    amount: '',
    description: '',
    status: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const validationSchema = Yup.object().shape({
    fiscalYear: Yup.string().required('Fiscal year is required'),
    category: Yup.string().required('Category is required'),
    amount: Yup.number().typeError('Amount must be a number').positive('Amount must be positive').required('Amount is required'),
    description: Yup.string(),
    status: Yup.string().required('Status is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setBudget((prevBudget) => ({
      ...prevBudget,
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
      text: 'Budget Allocation Added!',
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

  // Fix: Use async/await properly and don't return Promise in render
  const handleSubmit = () => {
    setSubmitting(true);

    validationSchema
      .validate(budget, { abortEarly: false })
      .then(() => {
        const data = {
          fiscalYear: budget.fiscalYear,
          category: budget.category,
          amount: Number(budget.amount),
          description: budget.description,
          status: budget.status
        };

        return axiosInstance.post('budget-allocations', data);
      })
      .then((response) => {
        if (response.status === 201) {
          sessionSuccess();
          onClose();
          onAdd();

          setBudget({
            fiscalYear: currentYear.toString(),
            category: '',
            amount: '',
            description: '',
            status: 'pending'
          });
        }
      })
      .catch((error) => {
        if (error.name === 'ValidationError') {
          const newErrors = {};

          error.inner.forEach((e) => {
            newErrors[e.path] = e.message;
          });

          setErrors(newErrors);
        } else {
          if (error.response && error.response.data && error.response.data.error) {
            sessionError(error.response.data.error);
          } else {
            sessionError('Oops, something went wrong!');
          }
        }
      })
      .finally(() => {
        setSubmitting(false);
      });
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
          <Typography variant="h6">Add Budget Allocation</Typography>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Fiscal Year</InputLabel>
            <Select
              name="fiscalYear"
              value={budget.fiscalYear}
              onChange={handleChange}
              label="Fiscal Year"
              error={Boolean(errors.fiscalYear)}
            >
              {years.map((year) => (
                <MenuItem key={year} value={year}>
                  {year}
                </MenuItem>
              ))}
            </Select>
            {errors.fiscalYear && (
              <Typography variant="caption" color="error">
                {errors.fiscalYear}
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Category</InputLabel>
            <Select name="category" value={budget.category} onChange={handleChange} label="Category" error={Boolean(errors.category)}>
              <MenuItem value="Tuition">Tuition</MenuItem>
              <MenuItem value="Exam Fees">Exam Fees</MenuItem>
              <MenuItem value="Sports Fees">Sports Fees</MenuItem>
            </Select>
            {errors.category && (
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
            name="amount"
            type="number"
            value={budget.amount}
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
            multiline
            rows={3}
            name="description"
            value={budget.description}
            onChange={handleChange}
            error={Boolean(errors.description)}
            helperText={errors.description}
          />
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Status</InputLabel>
            <Select name="status" value={budget.status} onChange={handleChange} label="Status" error={Boolean(errors.status)}>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="disbursed">Disbursed</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </Select>
            {errors.status && (
              <Typography variant="caption" color="error">
                {errors.status}
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" fullWidth onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Processing...' : 'Confirm'}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

AddBudget.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddBudget;
