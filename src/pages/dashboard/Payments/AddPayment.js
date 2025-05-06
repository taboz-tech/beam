import React, { useEffect, useState } from 'react';
import { Button, TextField, Grid, Typography, Paper, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

function AddPayment({ onAdd, onClose }) {
  // Get user roles from Redux store
  const userRoles = useSelector((state) => state.auth.role);

  // Check user permissions
  const isAdmin = userRoles.includes('admin');
  const generateReceiptNumber = () => {
    const timestampPart = Date.now().toString().slice(-5); // Take last 5 digits of timestamp
    const randomDigits = Math.floor(10000 + Math.random() * 90000); // 5 random digits
    return `R-${timestampPart}${randomDigits}`;
  };

  // Set default values based on role
  const [payment, setPayment] = useState({
    student: '',
    school: '',
    amount: '',
    paymentType: '',
    paymentMethod: isAdmin ? '' : 'pending_approval', // For regular users, default to pending_approval
    term: '',
    academicYear: '',
    receiptNumber: generateReceiptNumber(),
    notes: '',
    status: isAdmin ? '' : 'pending' // Regular users can only submit as pending
  });

  const [errors, setErrors] = useState({
    student: '',
    school: '',
    amount: '',
    paymentType: '',
    paymentMethod: '',
    term: '',
    academicYear: '',
    receiptNumber: '',
    notes: '',
    status: ''
  });

  const fetchData = async (url, setter) => {
    try {
      const response = await axiosInstance.get(url);
      setter(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const [schools, setSchools] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchData('/schools', setSchools);
    fetchData('/students', setStudents);
  }, []);

  // Create validation schema based on role
  const validationSchema = Yup.object().shape({
    student: Yup.string().required('Student is required'),
    school: Yup.string().required('School is required'),
    amount: Yup.number().required('Amount is required').min(0, 'Amount must be greater than or equal to 0'),
    paymentType: Yup.string().required('Payment type is required').oneOf(['Tuition', 'Exam Fees', 'Sports Fees'], 'Invalid payment type'),
    paymentMethod: isAdmin
      ? Yup.string()
          .required('Payment method is required')
          .oneOf(['cash', 'bank_transfer', 'mobile_money', 'cheque'], 'Invalid payment method')
      : Yup.string(),
    term: Yup.string().required('Term is required'),
    academicYear: Yup.string().required('Academic year is required'),
    receiptNumber: Yup.string().required('Receipt number is required'),
    status: isAdmin
      ? Yup.string().required('Status is required').oneOf(['pending', 'completed', 'failed', 'refunded'], 'Invalid status')
      : Yup.string(),
    notes: Yup.string()
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPayment((prevPayment) => ({
      ...prevPayment,
      [name]: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // For non-admin users, enforce specific values regardless of form state
      const submissionData = { ...payment };
      if (!isAdmin) {
        submissionData.status = 'pending';
        submissionData.paymentMethod = 'pending_approval';
      }

      await validationSchema.validate(submissionData, { abortEarly: false });

      const response = await axiosInstance.post('/payments', submissionData);

      if (response.status === 201) {
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: isAdmin ? 'Payment added successfully!' : 'Payment request submitted for approval!'
        });
        onAdd();
        onClose();
      }
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const newErrors = {};
        error.inner.forEach((err) => {
          newErrors[err.path] = err.message;
        });
        setErrors(newErrors);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.error || 'Failed to add payment'
        });
      }
    }
  };

  return (
    <Paper style={{ padding: '20px' }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              {isAdmin ? 'Add New Payment' : 'Submit Payment Request'}
            </Typography>
            {!isAdmin && (
              <Typography variant="body2" color="textSecondary">
                Your payment request will be submitted for admin approval.
              </Typography>
            )}
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.student}>
              <InputLabel>Student</InputLabel>
              <Select name="student" value={payment.student} onChange={handleChange}>
                {students.map((student) => (
                  <MenuItem key={student._id} value={student._id}>
                    {`${student.firstname} ${student.lastname}`}
                  </MenuItem>
                ))}
              </Select>
              {errors.student && (
                <Typography variant="caption" color="error">
                  {errors.student}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.school}>
              <InputLabel>School</InputLabel>
              <Select name="school" value={payment.school} onChange={handleChange}>
                {schools.map((school) => (
                  <MenuItem key={school._id} value={school._id}>
                    {school.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.school && (
                <Typography variant="caption" color="error">
                  {errors.school}
                </Typography>
              )}
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Amount"
              name="amount"
              type="number"
              value={payment.amount}
              onChange={handleChange}
              error={!!errors.amount}
              helperText={errors.amount}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth error={!!errors.paymentType}>
              <InputLabel>Payment Type</InputLabel>
              <Select name="paymentType" value={payment.paymentType} onChange={handleChange}>
                <MenuItem value="Tuition">Tuition</MenuItem>
                <MenuItem value="Exam Fees">Exam Fees</MenuItem>
                <MenuItem value="Sports Fees">Sports Fees</MenuItem>
              </Select>
              {errors.paymentType && (
                <Typography variant="caption" color="error">
                  {errors.paymentType}
                </Typography>
              )}
            </FormControl>
          </Grid>

          {/* Payment Method - Only visible to admin */}
          {isAdmin && (
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.paymentMethod}>
                <InputLabel>Payment Method</InputLabel>
                <Select name="paymentMethod" value={payment.paymentMethod} onChange={handleChange}>
                  <MenuItem value="cash">Cash</MenuItem>
                  <MenuItem value="bank_transfer">Bank Transfer</MenuItem>
                  <MenuItem value="mobile_money">Mobile Money</MenuItem>
                  <MenuItem value="cheque">Cheque</MenuItem>
                </Select>
                {errors.paymentMethod && (
                  <Typography variant="caption" color="error">
                    {errors.paymentMethod}
                  </Typography>
                )}
              </FormControl>
            </Grid>
          )}

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Term"
              name="term"
              value={payment.term}
              onChange={handleChange}
              error={!!errors.term}
              helperText={errors.term}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Academic Year"
              name="academicYear"
              value={payment.academicYear}
              onChange={handleChange}
              error={!!errors.academicYear}
              helperText={errors.academicYear}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Receipt Number"
              name="receiptNumber"
              value={payment.receiptNumber}
              disabled
              helperText="Auto-generated unique receipt number"
            />
          </Grid>

          {/* Status - Only visible to admin */}
          {isAdmin && (
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.status}>
                <InputLabel>Status</InputLabel>
                <Select name="status" value={payment.status} onChange={handleChange}>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="failed">Failed</MenuItem>
                  <MenuItem value="refunded">Refunded</MenuItem>
                </Select>
                {errors.status && (
                  <Typography variant="caption" color="error">
                    {errors.status}
                  </Typography>
                )}
              </FormControl>
            </Grid>
          )}

          {/* For non-admin users, show what status will be used */}
          {!isAdmin && (
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Status"
                value="Pending (auto-assigned)"
                disabled
                helperText="All new payment requests start as pending"
              />
            </Grid>
          )}

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Notes"
              name="notes"
              multiline
              rows={4}
              value={payment.notes}
              onChange={handleChange}
              error={!!errors.notes}
              helperText={errors.notes}
            />
          </Grid>

          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" style={{ marginRight: '10px' }}>
              {isAdmin ? 'Add Payment' : 'Submit Request'}
            </Button>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}

AddPayment.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddPayment;
