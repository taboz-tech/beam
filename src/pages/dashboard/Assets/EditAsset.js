import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { useSelector } from 'react-redux';

dayjs.extend(customParseFormat);

function EditAsset({ assetDetails, onClose }) {
  const roles = useSelector((state) => state.auth.role);
  const [allCategories, setAllCategories] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axiosInstance.get('assetCategories');
        setAllCategories(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCategories();
  }, []);

  const [asset, setAsset] = useState({
    name: assetDetails.name,
    category: assetDetails.category,
    value: assetDetails.value,
    purchaseDate: assetDetails.purchaseDate,
    serialNumber: assetDetails.serialNumber,
    description: assetDetails.description || ''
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
    // Reset errors when itemDetails change
    setErrors({
      name: '',
      category: '',
      value: '',
      purchaseDate: '',
      serialNumber: '',
      description: ''
    });

    // Update item state if assetDetails is not null
    if (assetDetails) {
      setAsset({
        name: assetDetails.name,
        category: assetDetails.category,
        value: assetDetails.value,
        purchaseDate: assetDetails.purchaseDate,
        serialNumber: assetDetails.serialNumber,
        description: assetDetails.description || ''
      });
    }
  }, [assetDetails]);

  const resetErrors = () => {
    setErrors({
      name: '',
      category: '',
      value: '',
      purchaseDate: '',
      serialNumber: '',
      description: ''
    });
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Asset Name is required'),
    category: Yup.string().required('Category is required'),
    value: Yup.number().required('Value is required').positive('Value must be a positive number'),
    purchaseDate: Yup.date().required('Purchase Date is required'),
    serialNumber: Yup.string().required('Serial Number is required'),
    description: Yup.string().required('Description is required')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAsset((prevRequest) => ({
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
      text: 'Asset Updated!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Opps something went wrong!',
      icon: 'error'
    });
  };

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(asset, { abortEarly: false });

      const data = {
        name: asset.name,
        category: asset.category,
        value: Number(asset?.value),
        purchaseDate: asset.purchaseDate,
        serialNumber: asset.serialNumber,
        description: asset.description
      };

      const response = await axiosInstance.put(`assets/${assetDetails._id}`, data);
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
          <Typography variant="h6">Edit Asset</Typography>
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
          <FormControl fullWidth variant="outlined" error={Boolean(errors.category)}>
            <InputLabel>Category</InputLabel>
            <Select name="category" value={String(asset.category || '')} onChange={handleChange} label="Category">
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
            label="Value"
            variant="outlined"
            fullWidth
            type="number"
            name="value"
            value={asset.value}
            onChange={handleChange}
            error={Boolean(errors.value)}
            helperText={errors.value}
            disabled={!isAdmin}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Serial Number"
            variant="outlined"
            fullWidth
            name="serialNumber"
            value={asset.serialNumber}
            onChange={handleChange}
            error={Boolean(errors.serialNumber)}
            helperText={errors.serialNumber}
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
          <DatePicker
            style={{ width: '100%' }}
            name="purchaseDate"
            defaultValue={dayjs()}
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

EditAsset.propTypes = {
  assetDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default EditAsset;
