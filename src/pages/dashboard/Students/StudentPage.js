import { Grid } from '@mui/material';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';
import AddStudent from './AddStudent';
import StudentTable from './StudentTable';
import { useSelector } from 'react-redux';

const StudentPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [students, setStudents] = useState([]);

  // Get user roles from Redux store
  const userRoles = useSelector((state) => state.auth.role);

  // Check user permissions
  const isAdmin = userRoles.includes('admin');
  useEffect(() => {
    axiosInstance
      .get('/students')
      .then((response) => {
        setStudents(response.data);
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

  const handleDeleteStudent = () => {
    // Fetch updated students and set them to state
    axiosInstance
      .get('/students')
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditStudent = () => {
    // Fetch updated students and set them to state
    axiosInstance
      .get('/students')
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddStudent = () => {
    // Fetch updated students and set them to state
    axiosInstance
      .get(`/students`)
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleToggleStatus = (studentId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

    axiosInstance
      .patch(`/students/${studentId}/verify`, { status: newStatus })
      .then(() => {
        // Update the students' status in the state
        setStudents((prevStudents) =>
          prevStudents.map((student) => (student._id === studentId ? { ...student, status: newStatus } : student))
        );
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Drawer
        title="Add Student"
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
        <AddStudent onAdd={handleAddStudent} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            {!isAdmin && (
              <Grid item>
                <Button variant="contained" color="primary" onClick={showDrawer}>
                  New Student
                </Button>
              </Grid>
            )}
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
                placeholder="Search Student"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <StudentTable
              students={students}
              searchTerm={searchTerm}
              onDelete={handleDeleteStudent}
              onEdit={handleEditStudent}
              onStatusUpdate={handleToggleStatus}
            />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default StudentPage;
