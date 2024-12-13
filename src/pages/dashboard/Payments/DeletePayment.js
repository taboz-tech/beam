import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';

function DeletePayment({ payment, onDelete, onClose }) {
  const handleDelete = async () => {
    try {
      const response = await axiosInstance.delete(`/payments/${payment._id}`);
      
      if (response.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Payment deleted successfully!'
        });
        onDelete();
        onClose();
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.error || 'Failed to delete payment'
      });
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Confirm Delete
      </Typography>
      <Typography variant="body1" gutterBottom>
        Are you sure you want to delete this payment?
      </Typography>
      <Typography variant="body2" color="textSecondary" paragraph>
        Receipt Number: {payment.receiptNumber}
        <br />
        Student: {`${payment.student?.firstname} ${payment.student?.lastname}`}
        <br />
        Amount: ${payment.amount}
        <br />
        Payment Type: {payment.paymentType}
      </Typography>
      <Box mt={2}>
        <Button
          variant="contained"
          color="error"
          onClick={handleDelete}
          style={{ marginRight: '10px' }}
        >
          Delete
        </Button>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
      </Box>
    </Box>
  );
}

DeletePayment.propTypes = {
  payment: PropTypes.object.isRequired,
  onDelete: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default DeletePayment;
