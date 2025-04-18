import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState } from 'react';
import { Button, Switch, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/coatofarms.png';
import PropTypes from 'prop-types';
import moment from 'moment';
import DeleteStudent from './DeleteStudent';
import EditStudentForm from './EditStudent';

export default function StudentTable({ students, searchTerm, onDelete, onEdit, onStatusUpdate }) {
  const [studentDetails, setStudentDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setStudentDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [studentDetailsEdit, setStudentDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setStudentDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  const handleEdit = () => {
    onEdit();
    onCloseEdit();
  };

  const studentColumns = [
    {
      title: 'Name',
      dataIndex: 'firstname',
      key: 'firstname'
    },
    {
      title: 'Surname',
      dataIndex: 'lastname',
      key: 'lastname'
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Phone',
      dataIndex: 'mobile',
      key: 'mobile'
    },
    {
      title: 'Gender',
      dataIndex: 'gender',
      key: 'gender'
    },
    {
      title: 'School',
      dataIndex: 'school',
      key: 'school',
      render: (record) => (record ? record.name : '')
    },
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => <Switch checked={status === 'active'} onChange={() => onStatusUpdate(record._id, status)} />
    },
    {
      title: 'Date Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Space size="middle">
            <Tooltip title="Delete Student" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit Student" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter students based on searchTerm
  const filteredStudents = students.filter(
    (student) =>
      student.firstname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Student"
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
          <DeleteStudent studentDetails={studentDetails} onClose={handleDelete} />
        </Drawer>

        <Drawer
          title="Edit Student"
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
          <EditStudentForm studentDetails={studentDetailsEdit} onClose={handleEdit} />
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
            columns={studentColumns}
            dataSource={filteredStudents.map((student) => ({ ...student, key: student._id }))}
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
            alt="Beam"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

StudentTable.propTypes = {
  students: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onStatusUpdate: PropTypes.func.isRequired
};
