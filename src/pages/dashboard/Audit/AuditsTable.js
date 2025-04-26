import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  IconButton,
  Chip,
  Tooltip,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle
} from '@mui/material';
import { EditOutlined, DeleteOutlined, VisibilityOutlined, AssignmentOutlined } from '@mui/icons-material';
import axiosInstance from 'configs/axiosConfig';

const AuditsTable = ({ audits, searchTerm, onDelete }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [auditToDelete, setAuditToDelete] = useState(null);
  const navigate = useNavigate();

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleDeleteClick = (audit) => {
    setAuditToDelete(audit);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (auditToDelete) {
      axiosInstance
        .delete(`/audit-trails/${auditToDelete._id}`)
        .then(() => {
          onDelete();
          setOpenDeleteDialog(false);
          setAuditToDelete(null);
        })
        .catch((error) => {
          console.error('Error deleting audit:', error);
          // You might want to show an error message to the user
        });
    }
  };

  const handleDeleteCancel = () => {
    setOpenDeleteDialog(false);
    setAuditToDelete(null);
  };

  const handleEditClick = (auditId) => {
    navigate(`/audit-trails/edit/${auditId}`);
  };

  const handleViewClick = (auditId) => {
    navigate(`/audit-trails/${auditId}`);
  };

  const handleAddFindingsClick = (auditId) => {
    navigate(`/audit-trails/${auditId}/findings`);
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

  return (
    <>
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
                  <Chip label={audit.status.replace(/([A-Z])/g, ' $1').trim()} color={getStatusColor(audit.status)} size="small" />
                </TableCell>
                <TableCell>{audit.findings ? audit.findings.length : 0}</TableCell>
                <TableCell align="center">
                  <Tooltip title="View Details">
                    <IconButton color="primary" onClick={() => handleViewClick(audit._id)}>
                      <VisibilityOutlined />
                    </IconButton>
                  </Tooltip>
                  {audit.status !== 'Closed' && (
                    <>
                      <Tooltip title="Edit">
                        <IconButton color="info" onClick={() => handleEditClick(audit._id)}>
                          <EditOutlined />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Add Findings">
                        <IconButton color="success" onClick={() => handleAddFindingsClick(audit._id)}>
                          <AssignmentOutlined />
                        </IconButton>
                      </Tooltip>
                      {(audit.status === 'Draft' || audit.status === 'ReviewRequired') && (
                        <Tooltip title="Delete">
                          <IconButton color="error" onClick={() => handleDeleteClick(audit)}>
                            <DeleteOutlined />
                          </IconButton>
                        </Tooltip>
                      )}
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {filteredAudits.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  No audits found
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

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={handleDeleteCancel}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText>Are you sure you want to delete this audit trail? This action cannot be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AuditsTable;
