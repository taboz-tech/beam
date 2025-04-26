import { useState, useEffect } from 'react';
import {
  Grid,
  Button,
  OutlinedInput,
  InputAdornment,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Box,
  Typography,
  IconButton,
  Chip,
  TextField,
  FormHelperText,
  Divider,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Stack,
  Alert,
  CircularProgress
} from '@mui/material';
import { Drawer, Space } from 'antd';
import { SearchOutlined, FilterOutlined, EditOutlined, DeleteOutlined, VisibilityOutlined, Add as AddIcon } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import MainCard from 'components/MainCard';
import axiosInstance from 'configs/axiosConfig';
import AddAudit from './AddAudit';
import moment from 'moment';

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

// Get status color
const getStatusColor = (status) => {
  switch (status) {
    case 'Draft':
      return 'default';
    case 'Completed':
      return 'success';
    case 'ReviewRequired':
      return 'warning';
    case 'ActionRequired':
      return 'error';
    case 'Closed':
      return 'info';
    default:
      return 'default';
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const AuditPage = () => {
  // Table states
  const [searchTerm, setSearchTerm] = useState('');
  const [audits, setAudits] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter states
  const [filterAuditType, setFilterAuditType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });
  const [institutions, setInstitutions] = useState([]);
  const [selectedInstitution, setSelectedInstitution] = useState('');
  const [isFiltersVisible, setIsFiltersVisible] = useState(false);

  // Drawer states
  const [addDrawerOpen, setAddDrawerOpen] = useState(false);
  const [detailsDrawerOpen, setDetailsDrawerOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);

  // Selected audit states
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [selectedAuditLoading, setSelectedAuditLoading] = useState(false);
  const [selectedAuditError, setSelectedAuditError] = useState('');

  // Edit form states
  const [editFormData, setEditFormData] = useState({
    auditType: '',
    summary: '',
    auditor: '',
    startDate: null,
    endDate: null,
    status: ''
  });
  const [editFormErrors, setEditFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete dialog state
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [auditToDelete, setAuditToDelete] = useState(null);

  // Finding dialog states
  const [openFindingDialog, setOpenFindingDialog] = useState(false);
  const [findingData, setFindingData] = useState({
    type: '',
    description: '',
    severity: 'Medium'
  });
  const [findingErrors, setFindingErrors] = useState({});
  const [submittingFinding, setSubmittingFinding] = useState(false);

  useEffect(() => {
    fetchAudits();
    fetchInstitutions();
  }, []);

  const fetchAudits = (filters = {}) => {
    // Construct query parameters
    const params = new URLSearchParams();
    if (filters.institution) params.append('institution', filters.institution);
    if (filters.auditType) params.append('auditType', filters.auditType);
    if (filters.status) params.append('status', filters.status);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);

    axiosInstance
      .get(`/audit-trails?${params.toString()}`)
      .then((response) => {
        setAudits(response.data);
      })
      .catch((error) => {
        console.error('Error fetching audits:', error);
      });
  };

  const fetchInstitutions = () => {
    axiosInstance
      .get('/schools')
      .then((response) => {
        setInstitutions(response.data);
      })
      .catch((error) => {
        console.error('Error fetching institutions:', error);
      });
  };

  // Table pagination handlers
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Search handlers
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter handlers
  const toggleFilters = () => {
    setIsFiltersVisible(!isFiltersVisible);
  };

  const applyFilters = () => {
    fetchAudits({
      institution: selectedInstitution,
      auditType: filterAuditType,
      status: filterStatus,
      startDate: dateRange.startDate,
      endDate: dateRange.endDate
    });
  };

  const resetFilters = () => {
    setSelectedInstitution('');
    setFilterAuditType('');
    setFilterStatus('');
    setDateRange({ startDate: null, endDate: null });
    fetchAudits();
  };

  // Add drawer handlers
  const showAddDrawer = () => {
    setAddDrawerOpen(true);
  };

  const closeAddDrawer = () => {
    setAddDrawerOpen(false);
  };

  const handleAddAudit = () => {
    fetchAudits();
    closeAddDrawer();
  };

  // Details drawer handlers
  const showDetailsDrawer = async (auditId) => {
    setSelectedAuditLoading(true);
    setSelectedAuditError('');

    try {
      const response = await axiosInstance.get(`/audit-trails/${auditId}`);
      setSelectedAudit(response.data);
      setDetailsDrawerOpen(true);
    } catch (err) {
      console.error('Error fetching audit details:', err);
      setSelectedAuditError('Failed to load audit details. Please try again.');
    } finally {
      setSelectedAuditLoading(false);
    }
  };

  const closeDetailsDrawer = () => {
    setDetailsDrawerOpen(false);
    setSelectedAudit(null);
  };

  // Edit drawer handlers
  const showEditDrawer = async (auditId) => {
    setSelectedAuditLoading(true);
    setSelectedAuditError('');
    setEditFormErrors({});

    try {
      const response = await axiosInstance.get(`/audit-trails/${auditId}`);
      const auditData = response.data;
      setSelectedAudit(auditData);

      // Format dates for form
      setEditFormData({
        auditType: auditData.auditType,
        summary: auditData.summary,
        auditor: auditData.auditor,
        startDate: moment(auditData.startDate), // Use moment here
        endDate: moment(auditData.endDate), // Use moment here
        status: auditData.status
      });

      setEditDrawerOpen(true);
    } catch (err) {
      console.error('Error fetching audit details:', err);
      setSelectedAuditError('Failed to load audit details. Please try again.');
    } finally {
      setSelectedAuditLoading(false);
    }
  };

  const closeEditDrawer = () => {
    setEditDrawerOpen(false);
    setEditFormData({
      auditType: '',
      summary: '',
      auditor: '',
      startDate: null,
      endDate: null,
      status: ''
    });
    setEditFormErrors({});
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });

    // Clear error when field is edited
    if (editFormErrors[name]) {
      setEditFormErrors({
        ...editFormErrors,
        [name]: ''
      });
    }
  };

  const handleEditDateChange = (name, date) => {
    setEditFormData({
      ...editFormData,
      [name]: date
    });

    // Clear error when field is edited
    if (editFormErrors[name]) {
      setEditFormErrors({
        ...editFormErrors,
        [name]: ''
      });
    }
  };

  const validateEditForm = () => {
    const newErrors = {};

    if (!editFormData.auditType) newErrors.auditType = 'Audit type is required';
    if (!editFormData.summary) newErrors.summary = 'Summary is required';
    if (!editFormData.auditor) newErrors.auditor = 'Auditor name is required';
    if (!editFormData.startDate) newErrors.startDate = 'Start date is required';
    if (!editFormData.endDate) newErrors.endDate = 'End date is required';
    if (!editFormData.status) newErrors.status = 'Status is required';

    if (editFormData.startDate && editFormData.endDate && editFormData.startDate > editFormData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }

    setEditFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();

    if (!validateEditForm()) return;

    setIsSubmitting(true);
    const auditId = selectedAudit._id;

    try {
      await axiosInstance.put(`/audit-trails/${auditId}`, editFormData);
      fetchAudits();
      closeEditDrawer();
      // Optionally, refresh the details if details drawer is open
      if (detailsDrawerOpen) {
        showDetailsDrawer(auditId);
      }
    } catch (error) {
      console.error('Error updating audit trail:', error);
      setEditFormErrors({
        ...editFormErrors,
        submit: error.response?.data?.error || error.response?.data?.message || 'Failed to update audit trail. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete handlers
  const handleDeleteClick = (audit) => {
    setAuditToDelete(audit);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (auditToDelete) {
      axiosInstance
        .delete(`/audit-trails/${auditToDelete._id}`)
        .then(() => {
          fetchAudits();
          setOpenDeleteDialog(false);
          setAuditToDelete(null);
          // Close details drawer if open for the deleted audit
          if (detailsDrawerOpen && selectedAudit && selectedAudit._id === auditToDelete._id) {
            closeDetailsDrawer();
          }
        })
        .catch((error) => {
          console.error('Error deleting audit:', error);
        });
    }
  };

  const handleDeleteCancel = () => {
    setOpenDeleteDialog(false);
    setAuditToDelete(null);
  };

  // Finding handlers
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
    if (!selectedAudit) return;

    setSubmittingFinding(true);
    try {
      await axiosInstance.post(`/audit-trails/${selectedAudit._id}/findings`, findingData);
      // Refresh audit details
      await showDetailsDrawer(selectedAudit._id);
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

  // Filter audits based on search term
  const filteredAudits = audits.filter((audit) => {
    const searchTermLower = searchTerm.toLowerCase();
    return (
      audit.summary.toLowerCase().includes(searchTermLower) ||
      audit.auditType.toLowerCase().includes(searchTermLower) ||
      audit.auditor.toLowerCase().includes(searchTermLower) ||
      (audit.institution.name && audit.institution.name.toLowerCase().includes(searchTermLower))
    );
  });

  return (
    <>
      {/* Add Audit Drawer */}
      <Drawer
        title="Add Audit Trail"
        width={600}
        onClose={closeAddDrawer}
        open={addDrawerOpen}
        extra={
          <Space>
            <Button onClick={closeAddDrawer}>Cancel</Button>
          </Space>
        }
      >
        <AddAudit onAdd={handleAddAudit} onClose={closeAddDrawer} institutions={institutions} />
      </Drawer>

      {/* View Audit Details Drawer */}
      <Drawer
        title="Audit Details"
        width={700}
        onClose={closeDetailsDrawer}
        open={detailsDrawerOpen}
        extra={
          <Space>
            {selectedAudit && selectedAudit.status !== 'Closed' && (
              <Button type="primary" onClick={() => showEditDrawer(selectedAudit._id)}>
                Edit
              </Button>
            )}
            <Button onClick={closeDetailsDrawer}>Close</Button>
          </Space>
        }
      >
        {selectedAuditLoading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="300px">
            <CircularProgress />
          </Box>
        ) : selectedAuditError ? (
          <Alert severity="error">{selectedAuditError}</Alert>
        ) : selectedAudit ? (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="h4">{selectedAudit.summary}</Typography>
                <Chip label={selectedAudit.status.replace(/([A-Z])/g, ' $1').trim()} color={getStatusColor(selectedAudit.status)} />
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
                {selectedAudit.institution.name}
              </Typography>

              <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
                Address
              </Typography>
              <Typography variant="body1" gutterBottom>
                {selectedAudit.institution.address}
              </Typography>

              <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
                Contact
              </Typography>
              <Typography variant="body1" gutterBottom>
                {selectedAudit.institution.contactNumber}
                <br />
                {selectedAudit.institution.email}
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" color="textSecondary">
                Audit Type
              </Typography>
              <Typography variant="body1" gutterBottom>
                {selectedAudit.auditType}
              </Typography>

              <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
                Auditor
              </Typography>
              <Typography variant="body1" gutterBottom>
                {selectedAudit.auditor}
              </Typography>

              <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
                Date Range
              </Typography>
              <Typography variant="body1" gutterBottom>
                {formatDate(selectedAudit.startDate)} to {formatDate(selectedAudit.endDate)}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider />
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h5">Findings ({selectedAudit.findings?.length || 0})</Typography>
                {selectedAudit.status !== 'Closed' && (
                  <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={openAddFindingDialog}>
                    Add Finding
                  </Button>
                )}
              </Box>
            </Grid>

            {selectedAudit.findings && selectedAudit.findings.length > 0 ? (
              selectedAudit.findings.map((finding, index) => (
                <Grid item xs={12} key={index}>
                  <Card variant="outlined">
                    <CardContent>
                      <Box display="flex" alignItems="center" mb={1}>
                        <Typography variant="h6">
                          {findingTypeIcon[finding.type]} {finding.type}
                        </Typography>
                        <Chip label={finding.severity} color={severityColorMap[finding.severity]} size="small" sx={{ ml: 2 }} />
                      </Box>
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
        ) : (
          <Alert severity="info">No audit selected</Alert>
        )}
      </Drawer>

      {/* Edit Audit Drawer */}
      <Drawer
        title="Edit Audit Trail"
        width={600}
        onClose={closeEditDrawer}
        open={editDrawerOpen}
        extra={
          <Space>
            <Button onClick={closeEditDrawer}>Cancel</Button>
          </Space>
        }
      >
        {selectedAuditLoading ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="300px">
            <CircularProgress />
          </Box>
        ) : selectedAuditError ? (
          <Alert severity="error">{selectedAuditError}</Alert>
        ) : selectedAudit ? (
          <Box component="form" onSubmit={handleEditSubmit} sx={{ p: 1 }}>
            {editFormErrors.submit && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {editFormErrors.submit}
              </Alert>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="subtitle1" color="textSecondary">
                  Institution
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {selectedAudit.institution.name}
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <Divider />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!editFormErrors.auditType}>
                  <InputLabel>Audit Type *</InputLabel>
                  <Select name="auditType" value={editFormData.auditType} onChange={handleEditChange} label="Audit Type *">
                    <MenuItem value="Financial">Financial</MenuItem>
                    <MenuItem value="Academic">Academic</MenuItem>
                    <MenuItem value="Administrative">Administrative</MenuItem>
                    <MenuItem value="Compliance">Compliance</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                  {editFormErrors.auditType && <FormHelperText>{editFormErrors.auditType}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={!!editFormErrors.status}>
                  <InputLabel>Status *</InputLabel>
                  <Select name="status" value={editFormData.status} onChange={handleEditChange} label="Status *">
                    <MenuItem value="Draft">Draft</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="ReviewRequired">Review Required</MenuItem>
                    <MenuItem value="ActionRequired">Action Required</MenuItem>
                    <MenuItem value="Closed">Closed</MenuItem>
                  </Select>
                  {editFormErrors.status && <FormHelperText>{editFormErrors.status}</FormHelperText>}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Summary *"
                  name="summary"
                  value={editFormData.summary}
                  onChange={handleEditChange}
                  multiline
                  rows={3}
                  error={!!editFormErrors.summary}
                  helperText={editFormErrors.summary}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Auditor Name *"
                  name="auditor"
                  value={editFormData.auditor}
                  onChange={handleEditChange}
                  error={!!editFormErrors.auditor}
                  helperText={editFormErrors.auditor}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <DatePicker
                    label="Start Date *"
                    value={editFormData.startDate} // Directly use the Moment object
                    onChange={(date) => handleEditDateChange('startDate', date)}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!editFormErrors.startDate,
                        helperText: editFormErrors.startDate
                      }
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item xs={12} sm={6}>
                <LocalizationProvider dateAdapter={AdapterMoment}>
                  <DatePicker
                    label="End Date *"
                    value={editFormData.endDate} // Directly use the Moment object
                    onChange={(date) => handleEditDateChange('endDate', date)}
                    minDate={editFormData.startDate || undefined}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!editFormErrors.endDate,
                        helperText: editFormErrors.endDate
                      }
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item xs={12}>
                <Stack direction="row" justifyContent="flex-end" spacing={2}>
                  <Button variant="outlined" onClick={closeEditDrawer}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" color="primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Updating...' : 'Update Audit Trail'}
                  </Button>
                </Stack>
              </Grid>
            </Grid>
          </Box>
        ) : (
          <Alert severity="info">No audit selected</Alert>
        )}
      </Drawer>

      {/* Main content */}
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item xs={12}>
          <Grid container alignItems="center" justifyContent="space-between" spacing={2}>
            <Grid item>
              <Button variant="contained" color="primary" onClick={showAddDrawer}>
                New Audit Trail
              </Button>
            </Grid>
            <Grid item>
              <Grid container spacing={2}>
                <Grid item>
                  <OutlinedInput
                    size="small"
                    id="header-search"
                    startAdornment={
                      <InputAdornment position="start" sx={{ mr: -0.5 }}>
                        <SearchOutlined />
                      </InputAdornment>
                    }
                    aria-describedby="header-search-text"
                    placeholder="Search Audits"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </Grid>
                <Grid item>
                  <Button variant="outlined" startIcon={<FilterOutlined />} onClick={toggleFilters}>
                    Filters
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          {isFiltersVisible && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={6} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Institution</InputLabel>
                    <Select value={selectedInstitution} label="Institution" onChange={(e) => setSelectedInstitution(e.target.value)}>
                      <MenuItem value="">All Institutions</MenuItem>
                      {institutions.map((institution) => (
                        <MenuItem key={institution._id} value={institution._id}>
                          {institution.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Audit Type</InputLabel>
                    <Select value={filterAuditType} label="Audit Type" onChange={(e) => setFilterAuditType(e.target.value)}>
                      <MenuItem value="">All Types</MenuItem>
                      <MenuItem value="Financial">Financial</MenuItem>
                      <MenuItem value="Academic">Academic</MenuItem>
                      <MenuItem value="Administrative">Administrative</MenuItem>
                      <MenuItem value="Compliance">Compliance</MenuItem>
                      <MenuItem value="Other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select value={filterStatus} label="Status" onChange={(e) => setFilterStatus(e.target.value)}>
                      <MenuItem value="">All Statuses</MenuItem>
                      <MenuItem value="Draft">Draft</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="ReviewRequired">Review Required</MenuItem>
                      <MenuItem value="ActionRequired">Action Required</MenuItem>
                      <MenuItem value="Closed">Closed</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={2}>
                  <Box display="flex" gap={1}>
                    <Button variant="contained" color="primary" onClick={applyFilters}>
                      Apply
                    </Button>
                    <Button variant="outlined" onClick={resetFilters}>
                      Reset
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}

          <MainCard sx={{ mt: 2 }} content={false}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Institution</TableCell>
                    <TableCell>Audit Type</TableCell>
                    <TableCell>Summary</TableCell>
                    <TableCell>Auditor</TableCell>
                    <TableCell>Start Date</TableCell>
                    <TableCell>End Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Findings</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredAudits.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((audit) => (
                    <TableRow hover key={audit._id}>
                      <TableCell>{audit.institution.name}</TableCell>
                      <TableCell>{audit.auditType}</TableCell>
                      <TableCell>{audit.summary.length > 50 ? `${audit.summary.substring(0, 50)}...` : audit.summary}</TableCell>
                      <TableCell>{audit.auditor}</TableCell>
                      <TableCell>{new Date(audit.startDate).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(audit.endDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Chip label={audit.status.replace(/([A-Z])/g, ' $1').trim()} color={getStatusColor(audit.status)} />
                      </TableCell>
                      <TableCell>{audit.findings?.length || 0}</TableCell>
                      <TableCell align="center">
                        <Stack direction="row" spacing={1} justifyContent="center">
                          <Tooltip title="View Details">
                            <IconButton color="primary" onClick={() => showDetailsDrawer(audit._id)}>
                              <VisibilityOutlined fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          {audit.status !== 'Closed' && (
                            <>
                              <Tooltip title="Edit">
                                <IconButton color="info" onClick={() => showEditDrawer(audit._id)}>
                                  <EditOutlined fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton color="error" onClick={() => handleDeleteClick(audit)}>
                                  <DeleteOutlined fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredAudits.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9} align="center">
                        No records found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredAudits.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </MainCard>
        </Grid>
      </Grid>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={handleDeleteCancel}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{'Confirm Deletion'}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete this audit trail? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Finding Dialog */}
      <Dialog open={openFindingDialog} onClose={closeFindingDialog}>
        <DialogTitle>Add Finding</DialogTitle>
        <DialogContent>
          {findingErrors.submit && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {findingErrors.submit}
            </Alert>
          )}
          <FormControl fullWidth margin="normal" error={!!findingErrors.type}>
            <InputLabel>Finding Type *</InputLabel>
            <Select name="type" value={findingData.type} onChange={handleFindingChange} label="Finding Type *">
              <MenuItem value="Observation">Observation</MenuItem>
              <MenuItem value="NonCompliance">Non-Compliance</MenuItem>
              <MenuItem value="Recommendation">Recommendation</MenuItem>
              <MenuItem value="PositiveFinding">Positive Finding</MenuItem>
            </Select>
            {findingErrors.type && <FormHelperText>{findingErrors.type}</FormHelperText>}
          </FormControl>
          <FormControl fullWidth margin="normal" error={!!findingErrors.severity}>
            <InputLabel>Severity</InputLabel>
            <Select name="severity" value={findingData.severity} onChange={handleFindingChange} label="Severity">
              <MenuItem value="Low">Low</MenuItem>
              <MenuItem value="Medium">Medium</MenuItem>
              <MenuItem value="High">High</MenuItem>
              <MenuItem value="Critical">Critical</MenuItem>
            </Select>
          </FormControl>
          <TextField
            margin="normal"
            fullWidth
            name="description"
            label="Description *"
            multiline
            rows={4}
            value={findingData.description}
            onChange={handleFindingChange}
            error={!!findingErrors.description}
            helperText={findingErrors.description}
          />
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

export default AuditPage;
