import { Grid } from '@mui/material';
import UserTable from './UsersTable';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import AddUser from './AddUser';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';

const UserPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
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

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDeleteUser = () => {
    // Fetch updated users and set them to state
    axiosInstance
      .get('/users')
      .then((response) => {
        setUsers(response.data);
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
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddUser = () => {
    // Fetch updated users and set them to state
    axiosInstance
      .get(`/users`)
      .then((response) => {
        setUsers(response.data);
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
    <>
      <Drawer
        title="Add User"
        width={500}
        onClose={onClose}
        open={open}
        extra={
          <Space>
            <Button>Cancel</Button>
            <Button type="primary">OK</Button>
          </Space>
        }
      >
        <AddUser onAdd={handleAddUser} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New User
              </Button>
            </Grid>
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
                inputProps={{
                  'aria-label': 'weight'
                }}
                placeholder="Search User"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <UserTable
              users={users}
              searchTerm={searchTerm}
              onDelete={handleDeleteUser}
              onEdit={handleEditUser}
              onStatusUpdate={handleToggleStatus}
            />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default UserPage;
