import React, { useState } from 'react';
import { Button, TextField, Grid } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import { useSelector } from 'react-redux';

function UpdateStock({ itemDetails, onClose }) {
  const userId = useSelector((state) => state.auth.userId);
  const buttonStyle3 = {
    backgroundColor: '#69A3DE',
    border: '1px solid #69A3DE',
    borderRadius: '50px',
    color: '#fff',
    variant: 'outline',
    padding: '2px 15px',
    margin: '5px',
    fontWeight: 'bold',
    cursor: 'pointer'
  };

  const [clicked, setClicked] = useState(false);

  const validationSchema = Yup.object().shape({
    stockType: Yup.string().required('Stock Type is required'),
    quantity: Yup.number().required('Quantity is required').positive('Quantity must be positive'),
    description: Yup.string().required('Description is required')
  });

  const formik = useFormik({
    initialValues: {
      stockType: '',
      quantity: '',
      description: ''
    },
    validationSchema,
    onSubmit: (values) => {
      handleSubmit(values);
    }
  });

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Stock Successfully Updated!',
      icon: 'success'
    });

    formik.resetForm();
    onClose();
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Oops, something went wrong!',
      icon: 'error'
    });
  };

  const code = itemDetails?.code;
  const itemId = itemDetails?._id;

  async function handleSubmit({ stockType, quantity, description }) {
    setClicked(true);

    if (validationSchema.isValidSync({ stockType, quantity, description })) {
      const parsedQuantity = Number(quantity);

      try {
        await axiosInstance.put(`/items/update/${itemId}`, {
          userId: userId,
          code: code,
          stockType: stockType,
          quantity: parsedQuantity,
          description: description
        });

        sessionSuccess();
      } catch (error) {
        console.log(error);
        sessionError();
      }
    }
  }

  return (
    <>
      <div style={{ padding: '20px' }}>
        <h3>Update Stock</h3>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Stock Type"
                variant="outlined"
                name="stockType"
                value={formik.values.stockType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={(clicked || formik.touched.stockType) && Boolean(formik.errors.stockType)}
                helperText={(clicked || formik.touched.stockType) && formik.errors.stockType}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="number"
                label="New Quantity"
                variant="outlined"
                name="quantity"
                value={formik.values.quantity}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={(clicked || formik.touched.quantity) && Boolean(formik.errors.quantity)}
                helperText={(clicked || formik.touched.quantity) && formik.errors.quantity}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                variant="outlined"
                name="description"
                value={formik.values.description}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={(clicked || formik.touched.description) && Boolean(formik.errors.description)}
                helperText={(clicked || formik.touched.description) && formik.errors.description}
              />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" style={buttonStyle3} onClick={() => setClicked(true)}>
                Confirm
              </Button>
            </Grid>
          </Grid>
        </form>
      </div>
    </>
  );
}

UpdateStock.propTypes = {
  itemDetails: PropTypes.any,
  onClose: PropTypes.func.isRequired
};

export default UpdateStock;
