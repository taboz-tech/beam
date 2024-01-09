import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, Select, MenuItem, FormControl, InputLabel, InputAdornment } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

function AddAsset() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [asset, setAsset] = useState({
    name: '',
    category: '',
    value: '',
    purchaseDate: dayjs(),
    serialNumber: '',
    description: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    category: '',
    value: '',
    purchaseDate: '',
    serialNumber: '',
    description: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('assetCategories');
        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === 'purchaseDate') {
      value && setAsset((prevAsset) => ({ ...prevAsset, [name]: dayjs(value) }));
    } else if (name === 'category') {
      setSelectedCategory(value);
    }

    setAsset((prevAsset) => ({ ...prevAsset, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Asset Added!',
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

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Asset Name is required'),
    category: Yup.string().required('Category is required'),
    value: Yup.number().required('Value is required').integer().typeError('Must be a positive number'),
    purchaseDate: Yup.date().required('Purchase Date is required'),
    serialNumber: Yup.string().required('Serial Number is required'),
    description: Yup.string().required('Description is required')
  });

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(asset, { abortEarly: false });
      const data = {
        name: asset.name,
        category: selectedCategory,
        value: Number(asset.value),
        purchaseDate: dayjs(asset.purchaseDate).format('YYYY-MM-DD'),
        serialNumber: asset.serialNumber,
        description: asset.description
      };

      const response = await axiosInstance.post('assets', data);
      if (response.status === 201) {
        sessionSuccess();
        setAsset({
          name: '',
          category: '',
          value: '',
          purchaseDate: dayjs(),
          serialNumber: '',
          description: ''
        });
        // Clear selectedCategory
        setSelectedCategory('');
      }
    } catch (error) {
      if (error.name === 'ValidationError') {
        const newErrors = {};

        error.inner.forEach((e) => {
          newErrors[e.path] = e.message;
        });

        setErrors(newErrors);
      } else if (error.response && error.response.status === 400) {
        sessionError(error.response.data.error);
      } else {
        console.log(error);
        sessionError('Oops, something went wrong!');
      }
    }
  };

  const paperStyle = {
    padding: 20,
    width: 400,
    margin: '20px auto',
    position: 'relative'
  };

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Add Asset</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Asset Name"
            variant="outlined"
            fullWidth
            name="name"
            value={asset.name}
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
            value={asset.description}
            onChange={handleChange}
            error={Boolean(errors.description)}
            helperText={errors.description}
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
            label="Value"
            variant="outlined"
            fullWidth
            name="value"
            type="number"
            value={asset.value}
            onChange={handleChange}
            error={Boolean(errors.value)}
            helperText={errors.value}
            InputProps={{
              startAdornment: <InputAdornment position="start">$</InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Serial Number"
            variant="outlined"
            fullWidth
            name="serialNumber"
            type="text"
            value={asset.serialNumber}
            onChange={handleChange}
            error={Boolean(errors.serialNumber)}
            helperText={errors.serialNumber}
          />
        </Grid>
        <Grid item xs={12}>
          <DatePicker
            style={{ width: '100%' }}
            name="purchaseDate"
            value={dayjs(asset.purchaseDate)}
            onChange={(date) => handleChange({ target: { name: 'purchaseDate', value: date } })}
            error={Boolean(errors.purchaseDate)}
            format="DD/MM/YYYY"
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
export default AddAsset;
