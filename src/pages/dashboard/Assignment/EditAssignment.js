import React, { useState, useEffect } from 'react';
import { Button, TextField, Grid, Typography, Paper } from '@mui/material';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { Autocomplete } from '@mui/material';

const EditAssignmentForm = ({ assignmentDetails, onClose }) => {
  const [assignment, setAssignment] = useState({
    additionalDetails: assignmentDetails.additionalDetails,
    assignedTo: assignmentDetails.assignedTo._id
  });

  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    // Set the selected user once the users state has been updated
    const assignedUser = users.find((user) => user._id === assignment.assignedTo);
    setSelectedUser(assignedUser);
  }, [users, assignment.assignedTo]);

  useEffect(() => {
    // Fetch users from the backend and set the state
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error('Error fetching users:', error);
      });
  }, []);

  const [errors, setErrors] = useState({
    additionalDetails: '',
    assignedTo: ''
  });

  useEffect(() => {
    // Reset errors when assignmentDetails change
    setErrors({
      additionalDetails: '',
      assignedTo: ''
    });

    // Update assignment state
    setAssignment({
      additionalDetails: assignmentDetails.additionalDetails,
      assignedTo: assignmentDetails.assignedTo._id
    });
  }, [assignmentDetails]);

  const resetErrors = () => {
    setErrors({
      additionalDetails: '',
      assignedTo: ''
    });
  };

  const validationSchema = Yup.object().shape({
    assignedTo: Yup.string().required('Assigned User is required')
  });

  const handleChange = (event, value, field) => {
    if (field === 'assignedTo') {
      setAssignment((prevAssignment) => ({
        ...prevAssignment,
        assignedTo: value ? value._id : ''
      }));
    } else {
      const { name, value } = event.target;
      setAssignment((prevAssignment) => ({
        ...prevAssignment,
        [name]: value
      }));
      resetErrors();
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Assignment Updated!',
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
      await validationSchema.validate(assignment, { abortEarly: false });

      const data = {
        additionalDetails: assignment.additionalDetails,
        assignedTo: assignment.assignedTo
      };

      const response = await axiosInstance.patch(`assignment/${assignmentDetails._id}`, data);
      if (response.status === 200) {
        sessionSuccess();
        setAssignment({
          additionalDetails: '',
          assignedTo: ''
        });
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

  return (
    <Paper elevation={3} style={paperStyle}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6">Edit Assignment</Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Additional Details"
            variant="outlined"
            fullWidth
            name="additionalDetails"
            value={assignment.additionalDetails}
            onChange={handleChange}
            error={Boolean(errors.additionalDetails)}
            helperText={errors.additionalDetails}
          />
        </Grid>
        <Grid item xs={12}>
          <Autocomplete
            options={users}
            getOptionLabel={(option) => `${option.firstname} ${option.lastname}`}
            value={selectedUser}
            onChange={(event, value) => handleChange(event, value, 'assignedTo')}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Assigned To"
                variant="outlined"
                fullWidth
                error={Boolean(errors.assignedTo)}
                helperText={errors.assignedTo}
              />
            )}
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

EditAssignmentForm.propTypes = {
  assignmentDetails: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired
};

export default EditAssignmentForm;
