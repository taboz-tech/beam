import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  Stack,
  Alert,
  CircularProgress,
  Divider
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import MainCard from 'components/MainCard';
import axiosInstance from 'configs/axiosConfig';

const EditAudit = () => {
  const { auditId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    auditType: '',
    summary: '',
    auditor: '',
    startDate: null,
    endDate: null,
    status: ''
  });

  const [originalAudit, setOriginalAudit] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    fetchAuditDetails();
  }, [auditId]);

  const fetchAuditDetails = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const response = await axiosInstance.get(`/audit-trails/${auditId}`);
      const auditData = response.data;
      setOriginalAudit(auditData);

      // Format dates for form
      setFormData({
        auditType: auditData.auditType,
        summary: auditData.summary,
        auditor: auditData.auditor,
        startDate: new Date(auditData.startDate),
        endDate: new Date(auditData.endDate),
        status: auditData.status
      });
    } catch (err) {
      console.error('Error fetching audit details:', err);
      setLoadError('Failed to load audit details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error when field is edited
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

    // Clear error when field is edited
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.auditType) newErrors.auditType = 'Audit type is required';
    if (!formData.summary) newErrors.summary = 'Summary is required';
    if (!formData.auditor) newErrors.auditor = 'Auditor name is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (!formData.status) newErrors.status = 'Status is required';

    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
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
      await axiosInstance.put(`/audit-trails/${auditId}`, formData);
      navigate(`/audit-trails/${auditId}`);
    } catch (error) {
      console.error('Error updating audit trail:', error);
      setSubmitError(error.response?.data?.error || error.response?.data?.message || 'Failed to update audit trail. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    navigate(`/audit-trails/${auditId}`);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (loadError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {loadError}
      </Alert>
    );
  }

  if (!originalAudit) {
    return <Alert severity="info">Audit not found</Alert>;
  }

  return (
    <>
      <Box mb={2}>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={handleBack}>
          Back to Audit Details
        </Button>
      </Box>

      <MainCard title="Edit Audit Trail">
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 1 }}>
          {submitError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {submitError}
            </Alert>
          )}

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="subtitle1" color="textSecondary">
                Institution
              </Typography>
              <Typography variant="body1" gutterBottom>
                {originalAudit.institution.name}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider />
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
                  <MenuItem value="Completed">Completed</MenuItem>
                  <MenuItem value="ReviewRequired">Review Required</MenuItem>
                  <MenuItem value="ActionRequired">Action Required</MenuItem>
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
              <LocalizationProvider dateAdapter={AdapterDateFns}>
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
              <LocalizationProvider dateAdapter={AdapterDateFns}>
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
                <Button variant="outlined" onClick={handleBack}>
                  Cancel
                </Button>
                <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Updating...' : 'Update Audit Trail'}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </MainCard>
    </>
  );
};

export default EditAudit;
