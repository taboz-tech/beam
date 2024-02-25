import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark, Switch } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import moment from 'moment';
import DeleteAssignment from './DeleteAssignment';
import EditAssignmentForm from './EditAssignment';

export default function AssignmentTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const userId = useSelector((state) => state.auth.userId);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    axiosInstance
      .get('/assignment')
      .then((response) => {
        // Filter assignments based on user role
        let fetchedAssignments;
        if (roles.includes('admin')) {
          fetchedAssignments = response.data;
        } else {
          fetchedAssignments = response.data.filter((assignment) => assignment.assignedTo && assignment.assignedTo._id === userId);
        }

        // Sort assignments by createdAt in descending order
        const sortedAssignments = fetchedAssignments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setAssignments(sortedAssignments);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [roles, userId]);

  const [assignmentDetails, setAssignmentDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setAssignmentDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setAssignmentDetails(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const isAdmin = roles.includes('admin');

  const assignmentColumn = [
    {
      title: 'Ref',
      dataIndex: 'package.ref',
      key: 'ref',
      render: (text, record) => (record.package ? record.package.ref : '')
    },
    {
      title: 'Recipient Address',
      dataIndex: 'package.recipientAddress',
      key: 'recipientAddress',
      render: (text, record) => (record.package ? record.package.recipientAddress : '')
    },
    {
      title: 'Recipient Location',
      dataIndex: 'package.recipientLocation',
      key: 'recipientLocation',
      render: (text, record) => (record.package ? record.package.recipientLocation : '')
    },
    {
      title: 'Additional Details',
      dataIndex: 'additionalDetails',
      key: 'additionalDetails'
    },
    {
      title: 'Time Assigned',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Assigned By',
      dataIndex: 'assignedBy',
      key: 'assignedBy',
      render: (assignedBy) => `${assignedBy.firstname} ${assignedBy.lastname}`
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => (
        <Switch
          checkedChildren="Completed"
          unCheckedChildren="Pending"
          checked={status === 'Completed'}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      )
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {isAdmin && (
            <Space size="middle">
              <Tooltip title="Delete Assignment" color="grey">
                <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
              </Tooltip>
            </Space>
          )}
          <Tooltip title="Edit Assignment" color="grey">
            <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
          </Tooltip>
        </div>
      )
    }
  ];

  // Filter assignment based on searchTerm
  const filteredAssignments = assignments.filter(
    (assignment) =>
      assignment.assignedBy.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.assignedBy.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.additionalDetails.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.assignedTo.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.assignedTo.lastname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.package.recipientLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.package.recipientAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.package.packageDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.package.ref.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteAssignment = () => {
    // Fetch updated Assignments and set them to state
    axiosInstance
      .get('/assignment')
      .then((response) => {
        setAssignments(response.data);
        onClose();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditAssignment = () => {
    // Fetch updated assignments and set them to state
    axiosInstance
      .get('/assignment')
      .then((response) => {
        setAssignments(response.data);
        onCloseEdit();
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleStatusChange = (record, checked) => {
    const newStatus = checked ? 'Completed' : 'Pending';

    // Make an API call to update the status
    axiosInstance
      .patch(`/assignment/${record._id}/status`, { status: newStatus })
      .then(() => {
        // If the API call is successful, update the local state
        const updatedAssignments = assignments.map((assignment) => {
          if (assignment._id === record._id) {
            return { ...assignment, status: newStatus };
          }
          return assignment;
        });
        setAssignments(updatedAssignments);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Assignment"
          width={600}
          onClose={onClose}
          open={open}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <DeleteAssignment assignmentDetails={assignmentDetails} onClose={handleDeleteAssignment} />
        </Drawer>

        <Drawer
          title="Edit Assignment"
          width={600}
          onClose={onCloseEdit}
          open={openEdit}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <EditAssignmentForm assignmentDetails={assignmentDetails} onClose={handleEditAssignment} />
        </Drawer>

        <TableContainer
          sx={{
            width: '100%',
            overflowX: 'auto',
            position: 'relative',
            display: 'block',
            maxWidth: '100%',
            '& td, & th': { whiteSpace: 'nowrap' }
          }}
        >
          <Table
            columns={assignmentColumn}
            dataSource={filteredAssignments.map((assignment) => ({ ...assignment, key: assignment._id }))}
            size="small"
            pagination={{
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
          />

          <img
            style={{
              zIndex: 5,
              maxWidth: 100,
              display: 'block',
              margin: '0 auto'
            }}
            src={avatar1}
            alt="hotCourier"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

AssignmentTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
