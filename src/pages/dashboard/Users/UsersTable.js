import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Switch, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import DeleteUser from './DeleteUser';
import EditUserForm from './EditUser';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import moment from 'moment';

export default function UserTable({ searchTerm }) {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [userDetails, setUserDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setUserDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [userDetailsEdit, setUserDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setUserDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const userColumns = [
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
      title: 'Last Login',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      render: (lastLogin) => {
        if (lastLogin) {
          return moment(lastLogin).format('YYYY-MM-DD HH:mm:ss');
        } else {
          return 'Never Logged In';
        }
      }
    },
    {
      title: 'Role',
      dataIndex: 'roles',
      key: 'roles'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status, record) => <Switch checked={status === 'active'} onChange={() => handleToggleStatus(record._id, status)} />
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
            <Tooltip title="Delete User" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit User" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter users based on searchTerm
  const filteredUsers = users.filter(
    (user) =>
      user.firstname.toLowerCase().includes(searchTerm.toLowerCase()) || user.lastname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteUser = () => {
    // Fetch updated users and set them to state
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
        onClose();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditUser = () => {
    // Fetch updated users and set them to state
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
        onCloseEdit();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleToggleStatus = (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

    axiosInstance
      .put(`/users/${userId}/status`, { status: newStatus })
      .then(() => {
        // Update the users' status in the state
        setUsers((prevUsers) => prevUsers.map((user) => (user._id === userId ? { ...user, status: newStatus } : user)));
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete User"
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
          <DeleteUser userDetails={userDetails} onClose={handleDeleteUser} />
        </Drawer>

        <Drawer
          title="Edit Item"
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
          <EditUserForm userDetails={userDetailsEdit} onClose={handleEditUser} />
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
            columns={userColumns}
            dataSource={filteredUsers.map((user) => ({ ...user, key: user._id }))}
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

UserTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
