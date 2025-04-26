import { useState } from 'react';
import { Box, Button, FormControl, FormHelperText, Grid, InputLabel, MenuItem, Select, TextField, Stack, Alert } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import axiosInstance from 'configs/axiosConfig';

const AddAudit = ({ onAdd, onClose, institutions }) => {
  const [formData, setFormData] = useState({
    institution: '',
    auditType: '',
    summary: '',
    auditor: '',
    startDate: null,
    endDate: null,
    status: 'Draft'
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleDateChange = (name, date) => {
    setFormData({
      ...formData,
      [name]: date
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.institution) newErrors.institution = 'Institution is required';
    if (!formData.auditType) newErrors.auditType = 'Audit type is required';
    if (!formData.summary) newErrors.summary = 'Summary is required';
    if (!formData.auditor) newErrors.auditor = 'Auditor name is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';

    if (formData.startDate && formData.endDate && formData.startDate.isAfter(formData.endDate)) {
      newErrors.endDate = 'End date must be after start date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      await axiosInstance.post('/audit-trails', formData);
      onAdd();
      onClose();
    } catch (error) {
      console.error('Error creating audit trail:', error);
      setSubmitError(error.response?.data?.error || error.response?.data?.message || 'Failed to create audit trail. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 1 }}>
      {submitError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {submitError}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <FormControl fullWidth error={!!errors.institution}>
            <InputLabel>Institution *</InputLabel>
            <Select name="institution" value={formData.institution} onChange={handleChange} label="Institution *">
              {institutions.map((institution) => (
                <MenuItem key={institution._id} value={institution._id}>
                  {institution.name}
                </MenuItem>
              ))}
            </Select>
            {errors.institution && <FormHelperText>{errors.institution}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.auditType}>
            <InputLabel>Audit Type *</InputLabel>
            <Select name="auditType" value={formData.auditType} onChange={handleChange} label="Audit Type *">
              <MenuItem value="Financial">Financial</MenuItem>
              <MenuItem value="Academic">Academic</MenuItem>
              <MenuItem value="Administrative">Administrative</MenuItem>
              <MenuItem value="Compliance">Compliance</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
            {errors.auditType && <FormHelperText>{errors.auditType}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6}>
          <FormControl fullWidth error={!!errors.status}>
            <InputLabel>Status *</InputLabel>
            <Select name="status" value={formData.status} onChange={handleChange} label="Status *">
              <MenuItem value="Draft">Draft</MenuItem>
              <MenuItem value="ReviewRequired">Review Required</MenuItem>
              <MenuItem value="ActionRequired">Action Required</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Closed">Closed</MenuItem>
            </Select>
            {errors.status && <FormHelperText>{errors.status}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Summary *"
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            multiline
            rows={3}
            error={!!errors.summary}
            helperText={errors.summary}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Auditor Name *"
            name="auditor"
            value={formData.auditor}
            onChange={handleChange}
            error={!!errors.auditor}
            helperText={errors.auditor}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="Start Date *"
              value={formData.startDate}
              onChange={(date) => handleDateChange('startDate', date)}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!errors.startDate,
                  helperText: errors.startDate
                }
              }}
            />
          </LocalizationProvider>
        </Grid>

        <Grid item xs={12} sm={6}>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="End Date *"
              value={formData.endDate}
              onChange={(date) => handleDateChange('endDate', date)}
              minDate={formData.startDate || undefined}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: !!errors.endDate,
                  helperText: errors.endDate
                }
              }}
            />
          </LocalizationProvider>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <Button variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Audit Trail'}
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AddAudit;
