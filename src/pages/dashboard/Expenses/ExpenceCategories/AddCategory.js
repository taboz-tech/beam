import React, { useState } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';

const paperStyle = {
  padding: 20,
  width: 300,
  margin: 'auto'
};

function AddCategory({ onAdd, onClose }) {
  const [category, setCategory] = useState({
    name: '',
    description: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    description: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCategory((prevCategory) => ({
      ...prevCategory,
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
      text: 'Category Added!',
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

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Category Name is required'),
    description: Yup.string().required('Description is required')
  });

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(category, { abortEarly: false });
      const response = await axiosInstance.post('expenseCategories', {
        name: category.name,
        description: category.description
      });

      console.log(response);
      sessionSuccess();
      onClose();
      onAdd();

      setCategory({
        name: '',
        description: ''
      });
    } catch (error) {
      console.error(error);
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

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Add Category</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Category Name"
            variant="outlined"
            fullWidth
            name="name"
            value={category.name}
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
            value={category.description}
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
AddCategory.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddCategory;
