import React, { useEffect, useState } from 'react';
import { Button, TextField, Grid, Typography, Paper, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { UploadOutlined } from '@mui/icons-material';
import moment from 'moment'

function AddStudent({ onAdd, onClose }) {
  const [student, setStudent] = useState({
    firstname: '',
    lastname: '',
    email: '',
    gender: '',
    dateOfBirth: moment(),
    mobile: '',
    school: '',
    grade: '',
    guardianName: '',
    guardianContact: '',
    address: ''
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
    address: '',
    birthCertificate: '',
    deathCertificate: ''
  });

  // Add state for certificate files
  const [birthCertificate, setBirthCertificate] = useState(null);
  const [deathCertificate, setDeathCertificate] = useState(null);
  const [certificateNames, setCertificateNames] = useState({
    birthCertificate: '',
    deathCertificate: ''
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
    mobile: Yup.string()
      .required('Mobile number is required')
      .matches(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
    school: Yup.string().required('School name is required'),
    grade: Yup.string().required('Grade is required'),
    guardianName: Yup.string().required('Guardian name is required').min(2, 'Guardian name must be at least 2 characters'),
    guardianContact: Yup.string()
      .required('Guardian contact is required')
      .matches(/^[0-9]{10}$/, 'Guardian contact must be exactly 10 digits'),
    address: Yup.string()
      .required('Address is required')
      .min(5, 'Address must be at least 5 characters')
      .max(100, 'Address must not exceed 100 characters'),
    birthCertificate: Yup.mixed(),
    deathCertificate: Yup.mixed()
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  // Handle file changes for certificates
  const handleFileChange = (event) => {
    const { name, files } = event.target;
    const file = files[0];

    if (!file) return;

    // Validate file type (PDF only)
    if (file.type !== 'application/pdf') {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: 'Only PDF files are allowed'
      }));
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: 'File size should be less than 5MB'
      }));
      return;
    }

    // Set the file in state
    if (name === 'birthCertificate') {
      setBirthCertificate(file);
    } else if (name === 'deathCertificate') {
      setDeathCertificate(file);
    }

    // Update file name display
    setCertificateNames((prev) => ({
      ...prev,
      [name]: file.name
    }));

    // Clear any errors
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: ''
    }));
  };

  const handleDateChange = (date) => {
    if (date && moment(date).isValid()) {
      setStudent((prevRequest) => ({
        ...prevRequest,
        dateOfBirth: date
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
      text: 'Student Added!',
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

      // Create FormData object for multipart/form-data submission
      const formData = new FormData();

      // Add student data to FormData
      Object.keys(student).forEach((key) => {
        if (key === 'dateOfBirth' && student[key]) {
          // Format date properly for backend
          formData.append(key, student[key].format('YYYY-MM-DD'));
        } else if (student[key]) {
          formData.append(key, student[key]);
        }
      });

      // Add certificate files if they exist
      if (birthCertificate) {
        formData.append('birthCertificate', birthCertificate);
      }
      if (deathCertificate) {
        formData.append('deathCertificate', deathCertificate);
      }

      // Send the request with FormData
      const response = await axiosInstance.post('students', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (response.status === 201) {
        sessionSuccess();
        onClose();
        onAdd();

        // Reset form
        setStudent({
          firstname: '',
          lastname: '',
          email: '',
          gender: '',
          dateOfBirth: moment(),
          mobile: '',
          school: '',
          grade: '',
          guardianName: '',
          guardianContact: '',
          address: ''
        });
        setBirthCertificate(null);
        setDeathCertificate(null);
        setCertificateNames({
          birthCertificate: '',
          deathCertificate: ''
        });
      }
    } catch (error) {
      if (error.name === 'ValidationError') {
        const newErrors = {};
        error.inner.forEach((e) => {
          newErrors[e.path] = e.message;
        });
        setErrors(newErrors);
      } else {
        if (error.response?.status === 409) {
          // Handle 409 Conflict error
          const errorMessage = error.response.data?.error?.includes('same name')
            ? 'Student with same name exists in this school'
            : 'Email already exists';
          sessionError(errorMessage || 'Conflict detected');
        } else if (error.response?.status === 400) {
          // Handle 400 Bad Request
          console.error('Bad Request:', error.response.data);
          sessionError('Oops, something went wrong!');
        } else {
          // Handle generic errors
          console.error('Unexpected error:', error);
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

  const fileInputStyle = {
    display: 'none'
  };

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Add Student</Typography>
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
            <Select name="gender" value={student.gender} onChange={handleChange} label="Gender" error={Boolean(errors.gender)}>
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
            {Boolean(errors.gender) && (
              <Typography variant="caption" color="error">
                {errors.gender}
              </Typography>
            )}
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="Date Of Birth"
              value={student.dateOfBirth ? moment(student.dateOfBirth) : null}
              onChange={handleDateChange}
              renderInput={(params) => (
                <TextField {...params} fullWidth error={Boolean(errors.dateOfBirth)} helperText={errors.dateOfBirth} />
              )}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth variant="outlined" error={Boolean(errors.school)}>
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

        {/* Birth Certificate Upload */}
        <Grid item xs={12} sm={6}>
          <input
            accept="application/pdf"
            style={fileInputStyle}
            id="birth-certificate-upload"
            type="file"
            name="birthCertificate"
            onChange={handleFileChange}
          />
          <label htmlFor="birth-certificate-upload">
            <Button variant="outlined" component="span" fullWidth startIcon={<UploadOutlined />} style={{ textTransform: 'none' }}>
              Upload Birth Certificate
            </Button>
          </label>
          {certificateNames.birthCertificate && (
            <Typography variant="caption" display="block" style={{ marginTop: '4px', wordBreak: 'break-all' }}>
              {certificateNames.birthCertificate}
            </Typography>
          )}
          {errors.birthCertificate && (
            <Typography variant="caption" color="error">
              {errors.birthCertificate}
            </Typography>
          )}
          <Typography variant="caption" display="block" style={{ marginTop: '4px', color: 'rgba(0, 0, 0, 0.6)' }}>
            PDF only, max 5MB
          </Typography>
        </Grid>

        {/* Death Certificate Upload */}
        <Grid item xs={12} sm={6}>
          <input
            accept="application/pdf"
            style={fileInputStyle}
            id="death-certificate-upload"
            type="file"
            name="deathCertificate"
            onChange={handleFileChange}
          />
          <label htmlFor="death-certificate-upload">
            <Button variant="outlined" component="span" fullWidth startIcon={<UploadOutlined />} style={{ textTransform: 'none' }}>
              Upload Death Certificate
            </Button>
          </label>
          {certificateNames.deathCertificate && (
            <Typography variant="caption" display="block" style={{ marginTop: '4px', wordBreak: 'break-all' }}>
              {certificateNames.deathCertificate}
            </Typography>
          )}
          {errors.deathCertificate && (
            <Typography variant="caption" color="error">
              {errors.deathCertificate}
            </Typography>
          )}
          <Typography variant="caption" display="block" style={{ marginTop: '4px', color: 'rgba(0, 0, 0, 0.6)' }}>
            PDF only, max 5MB
          </Typography>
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

AddStudent.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default AddStudent;
