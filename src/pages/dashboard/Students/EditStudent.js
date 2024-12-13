import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper, MenuItem, FormControl, InputLabel, Select } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

const EditStudentForm = ({ studentDetails, onClose }) => {
  const [student, setStudent] = useState({
    firstname: studentDetails.firstname,
    lastname: studentDetails.lastname,
    email: studentDetails.email,
    gender: studentDetails.gender,
    mobile: studentDetails.mobile,
    dateOfBirth: studentDetails.dateOfBirth,
    school: studentDetails.school,
    grade: studentDetails.grade,
    guardianName: studentDetails.guardianName,
    guardianContact: studentDetails.guardianContact,
    address: studentDetails.address
  });
  const [errors, setErrors] = useState({
    firstname: '',
    lastname: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    mobile: '',
    school: '',
    grade: '',
    guardianName: '',
    guardianContact: '',
    address: ''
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
  useEffect(() => {
    fetchData(`/schools`, setSchools);
  }, []);

  useEffect(() => {
    // Reset errors when studentDetails change
    if (studentDetails) {
      setErrors({
        firstname: '',
        lastname: '',
        email: '',
        gender: '',
        dateOfBirth: '',
        mobile: '',
        school: '',
        grade: '',
        guardianName: '',
        guardianContact: '',
        address: ''
      });
      setStudent({
        firstname: studentDetails.firstname,
        lastname: studentDetails.lastname,
        email: studentDetails.email,
        gender: studentDetails.gender,
        mobile: studentDetails.mobile,
        dateOfBirth: studentDetails.dateOfBirth,
        school: studentDetails.school,
        grade: studentDetails.grade,
        guardianName: studentDetails.guardianName,
        guardianContact: studentDetails.guardianContact,
        address: studentDetails.address
      });
    }
  }, [studentDetails]);

  const resetErrors = () => {
    setErrors({
      firstname: '',
      lastname: '',
      email: '',
      gender: '',
      dateOfBirth: '',
      mobile: '',
      school: '',
      grade: '',
      guardianName: '',
      guardianContact: '',
      address: ''
    });
  };

  const validationSchema = Yup.object().shape({
    firstname: Yup.string()
      .required('First Name is required')
      .min(2, 'First Name must be at least 2 characters')
      .max(50, 'First Name must not exceed 50 characters'),
    lastname: Yup.string()
      .required('Last Name is required')
      .min(2, 'Last Name must be at least 2 characters')
      .max(50, 'Last Name must not exceed 50 characters'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    gender: Yup.string().required('Gender is required').oneOf(['male', 'female', 'other'], 'Invalid gender selected'),
    dateOfBirth: Yup.date().required('Date of Birth is required').max(new Date(), 'Date of Birth cannot be in the future'),
    mobile: Yup.string().required('Mobile number is required'),
    school: Yup.string().required('School name is required'),
    grade: Yup.string().required('Grade is required'),
    guardianName: Yup.string().required('Guardian name is required').min(2, 'Guardian name must be at least 2 characters'),
    guardianContact: Yup.string().required('Guardian contact is required'),
    address: Yup.string()
      .required('Address is required')
      .min(5, 'Address must be at least 5 characters')
      .max(100, 'Address must not exceed 100 characters')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setStudent((prevRequest) => ({
      ...prevRequest,
      [name]: value
    }));
    resetErrors();
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  const handleDateChange = (date) => {
    if (date && date.isValid()) {
      setStudent((prevRequest) => ({
        ...prevRequest,
        dateOfBirth: date  // Keep it as a Moment object if AdapterMoment is in use
      }));
      setErrors((prevErrors) => ({
        ...prevErrors,
        dateOfBirth: ''
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        dateOfBirth: 'Invalid Date'
      }));
    }
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Student Updated!',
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
      await validationSchema.validate(student, { abortEarly: false });

      const data = {
        firstname: student.firstname,
        lastname: student.lastname,
        gender: student.gender,
        dateOfBirth: student.dateOfBirth,
        mobile: student.mobile,
        school: student.school,
        guardianName: student.guardianName,
        guardianContact: student.guardianContact,
        grade: student.grade,
        email: student.email,
        address: student.address
      };

      const response = await axiosInstance.put(`students/${studentDetails._id}`, data);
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
          console.log(error);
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
          <Typography variant="h6">Edit Student</Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="First Name"
            variant="outlined"
            fullWidth
            name="firstname"
            value={student.firstname}
            onChange={handleChange}
            error={Boolean(errors.firstname)}
            helperText={errors.firstname}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Last Name"
            variant="outlined"
            fullWidth
            name="lastname"
            value={student.lastname}
            onChange={handleChange}
            error={Boolean(errors.lastname)}
            helperText={errors.lastname}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Mobile"
            variant="outlined"
            fullWidth
            name="mobile"
            value={student.mobile}
            onChange={handleChange}
            error={Boolean(errors.mobile)}
            helperText={errors.mobile}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            name="email"
            value={student.email}
            onChange={handleChange}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined">
            <InputLabel>Gender</InputLabel>
            <Select
              name="gender"
              value={student.gender}
              onChange={handleChange}
              label="Gender"
              error={Boolean(errors.gender)}
              helperText={errors.gender}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="Date Of Birth"
              value={student.dob}
              onChange={handleDateChange}
              renderInput={(params) => <TextField {...params} />}
              error={Boolean(errors.dob)}
              helperText={errors.dob}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined" error={Boolean(errors.grade)}>
            <InputLabel>School</InputLabel>
            <Select name="school" value={student.school} onChange={handleChange} label="School">
              {schools.map((school) => (
                <MenuItem key={school._id} value={school._id}>
                  {school.name}
                </MenuItem>
              ))}
            </Select>
            {Boolean(errors.school) && (
              <Typography variant="caption" color="error">
                {errors.school}
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Grade"
            variant="outlined"
            fullWidth
            name="grade"
            value={student.grade}
            onChange={handleChange}
            error={Boolean(errors.grade)}
            helperText={errors.grade}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Guardian Name"
            variant="outlined"
            fullWidth
            name="guardianName"
            value={student.guardianName}
            onChange={handleChange}
            error={Boolean(errors.guardianName)}
            helperText={errors.guardianName}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Guardian Contact"
            variant="outlined"
            fullWidth
            name="guardianContact"
            value={student.guardianContact}
            onChange={handleChange}
            error={Boolean(errors.guardianContact)}
            helperText={errors.guardianContact}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Address"
            variant="outlined"
            fullWidth
            name="address"
            type="text"
            value={student.address}
            onChange={handleChange}
            error={Boolean(errors.address)}
            helperText={errors.address}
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
};

EditStudentForm.propTypes = {
  studentDetails: PropTypes.object,
  onClose: PropTypes.func.isRequired
};

export default EditStudentForm;
