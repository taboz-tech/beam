import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Typography,
  Button,
  Divider,
  Chip,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  CircularProgress,
  Alert,
  Stack
} from '@mui/material';
import { ArrowBack as ArrowBackIcon, Edit as EditIcon, Add as AddIcon, Close as CloseIcon } from '@mui/icons-material';
import MainCard from 'components/MainCard';
import axiosInstance from 'configs/axiosConfig';

// Finding Severity Color Map
const severityColorMap = {
  Low: 'success',
  Medium: 'info',
  High: 'warning',
  Critical: 'error'
};

// Finding Type Icon Map
const findingTypeIcon = {
  Observation: '👁️',
  NonCompliance: '⚠️',
  Recommendation: '💡',
  PositiveFinding: '✅'
};

const AuditDetail = () => {
  const { auditId } = useParams();
  const navigate = useNavigate();
  const [audit, setAudit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFindingDialog, setOpenFindingDialog] = useState(false);
  const [findingData, setFindingData] = useState({
    type: '',
    description: '',
    severity: 'Medium'
  });
  const [findingErrors, setFindingErrors] = useState({});
  const [submittingFinding, setSubmittingFinding] = useState(false);

  useEffect(() => {
    fetchAuditDetails();
  }, [auditId]);

  const fetchAuditDetails = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axiosInstance.get(`/audit-trails/${auditId}`);
      setAudit(response.data);
    } catch (err) {
      console.error('Error fetching audit details:', err);
      setError('Failed to load audit details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/audit-trails');
  };

  const handleEdit = () => {
    navigate(`/audit-trails/edit/${auditId}`);
  };

  const openAddFindingDialog = () => {
    setFindingData({
      type: '',
      description: '',
      severity: 'Medium'
    });
    setFindingErrors({});
    setOpenFindingDialog(true);
  };

  const closeFindingDialog = () => {
    setOpenFindingDialog(false);
  };

  const handleFindingChange = (e) => {
    const { name, value } = e.target;
    setFindingData({
      ...findingData,
      [name]: value
    });

    // Clear error when field is edited
    if (findingErrors[name]) {
      setFindingErrors({
        ...findingErrors,
        [name]: ''
      });
    }
  };

  const validateFindingForm = () => {
    const errors = {};
    if (!findingData.type) errors.type = 'Type is required';
    if (!findingData.description) errors.description = 'Description is required';

    setFindingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddFinding = async () => {
    if (!validateFindingForm()) return;

    setSubmittingFinding(true);
    try {
      await axiosInstance.post(`/audit-trails/${auditId}/findings`, findingData);
      await fetchAuditDetails();
      closeFindingDialog();
    } catch (err) {
      console.error('Error adding finding:', err);
      setFindingErrors({
        ...findingErrors,
        submit: err.response?.data?.error || 'Failed to add finding. Please try again.'
      });
    } finally {
      setSubmittingFinding(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="300px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        {error}
      </Alert>
    );
  }

  if (!audit) {
    return <Alert severity="info">Audit not found</Alert>;
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <Box mb={2}>
        <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={handleBack} sx={{ mr: 2 }}>
          Back to Audits
        </Button>

        {audit.status !== 'Closed' && (
          <Button variant="contained" startIcon={<EditIcon />} onClick={handleEdit}>
            Edit Audit
          </Button>
        )}
      </Box>

      <MainCard>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="h4">{audit.summary}</Typography>
              <Chip
                label={audit.status.replace(/([A-Z])/g, ' $1').trim()}
                color={
                  audit.status === 'Draft'
                    ? 'default'
                    : audit.status === 'Completed'
                    ? 'success'
                    : audit.status === 'ReviewRequired'
                    ? 'warning'
                    : audit.status === 'ActionRequired'
                    ? 'error'
                    : audit.status === 'Closed'
                    ? 'info'
                    : 'default'
                }
              />
            </Stack>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" color="textSecondary">
              Institution
            </Typography>
            <Typography variant="body1" gutterBottom>
              {audit.institution.name}
            </Typography>

            <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
              Address
            </Typography>
            <Typography variant="body1" gutterBottom>
              {audit.institution.address}
            </Typography>

            <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
              Contact
            </Typography>
            <Typography variant="body1" gutterBottom>
              {audit.institution.contactNumber}
              <br />
              {audit.institution.email}
            </Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" color="textSecondary">
              Audit Type
            </Typography>
            <Typography variant="body1" gutterBottom>
              {audit.auditType}
            </Typography>

            <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
              Auditor
            </Typography>
            <Typography variant="body1" gutterBottom>
              {audit.auditor}
            </Typography>

            <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
              Date Range
            </Typography>
            <Typography variant="body1" gutterBottom>
              {formatDate(audit.startDate)} to {formatDate(audit.endDate)}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="h5">Findings ({audit.findings?.length || 0})</Typography>
              {audit.status !== 'Closed' && (
                <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={openAddFindingDialog}>
                  Add Finding
                </Button>
              )}
            </Box>
          </Grid>

          {audit.findings && audit.findings.length > 0 ? (
            audit.findings.map((finding, index) => (
              <Grid item xs={12} key={index}>
                <Card variant="outlined">
                  <CardHeader
                    title={
                      <Box display="flex" alignItems="center">
                        <Typography variant="h6">
                          {findingTypeIcon[finding.type]} {finding.type}
                        </Typography>
                        <Chip label={finding.severity} color={severityColorMap[finding.severity]} size="small" sx={{ ml: 2 }} />
                      </Box>
                    }
                  />
                  <CardContent>
                    <Typography variant="body1">{finding.description}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Alert severity="info">No findings have been added to this audit trail yet.</Alert>
            </Grid>
          )}
        </Grid>
      </MainCard>

      {/* Add Finding Dialog */}
      <Dialog open={openFindingDialog} onClose={closeFindingDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          Add Finding
          <IconButton
            aria-label="close"
            onClick={closeFindingDialog}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {findingErrors.submit && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {findingErrors.submit}
            </Alert>
          )}
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!findingErrors.type}>
                <InputLabel>Finding Type *</InputLabel>
                <Select name="type" value={findingData.type} onChange={handleFindingChange} label="Finding Type *">
                  <MenuItem value="Observation">Observation</MenuItem>
                  <MenuItem value="NonCompliance">Non-Compliance</MenuItem>
                  <MenuItem value="Recommendation">Recommendation</MenuItem>
                  <MenuItem value="PositiveFinding">Positive Finding</MenuItem>
                </Select>
                {findingErrors.type && <FormHelperText>{findingErrors.type}</FormHelperText>}
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Severity</InputLabel>
                <Select name="severity" value={findingData.severity} onChange={handleFindingChange} label="Severity">
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                  <MenuItem value="Critical">Critical</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description *"
                name="description"
                value={findingData.description}
                onChange={handleFindingChange}
                multiline
                rows={4}
                error={!!findingErrors.description}
                helperText={findingErrors.description}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeFindingDialog}>Cancel</Button>
          <Button onClick={handleAddFinding} variant="contained" color="primary" disabled={submittingFinding}>
            {submittingFinding ? 'Adding...' : 'Add Finding'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AuditDetail;
