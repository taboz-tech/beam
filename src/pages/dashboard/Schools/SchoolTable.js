import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/coatofarms.png';
import PropTypes from 'prop-types';
import moment from 'moment';
import DeleteSchool from './DeleteSchool';
import EditSchoolForm from './EditSchool';

export default function SchoolTable({ schools, searchTerm, onDelete, onEdit }) {
  const [schoolDetails, setSchoolDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setSchoolDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [schoolDetailsEdit, setSchoolDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setSchoolDetailsEdit(record);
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

  const schoolColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Principal',
      dataIndex: 'principal',
      key: 'principal'
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email'
    },
    {
      title: 'Mobile',
      dataIndex: 'contactNumber',
      key: 'contactNumber'
    },
    {
      title: 'District',
      dataIndex: ['district', 'name'],
      key: 'district'
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address'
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
            <Tooltip title="Delete School" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit School" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter schools based on searchTerm
  const filteredSchools = schools.filter(
    (school) =>
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) || school.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete School"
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
          <DeleteSchool schoolDetails={schoolDetails} onClose={handleDelete} />
        </Drawer>

        <Drawer
          title="Edit School"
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
          <EditSchoolForm schoolDetails={schoolDetailsEdit} onClose={handleEdit} />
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
            columns={schoolColumns}
            dataSource={filteredSchools.map((school) => ({ ...school, key: school._id }))}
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

SchoolTable.propTypes = {
  schools: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onStatusUpdate: PropTypes.func.isRequired
};
