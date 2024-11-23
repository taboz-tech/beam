import { Grid } from '@mui/material';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';
import AddSchool from './AddSchool';
import SchoolTable from './SchoolTable';

const SchoolPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [schools, setSchools] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/schools')
      .then((response) => {
        setSchools(response.data);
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

  const handleDeleteSchool = () => {
    // Fetch updated schools and set them to state
    axiosInstance
      .get('/schools')
      .then((response) => {
        setSchools(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditSchool = () => {
    // Fetch updated schools and set them to state
    axiosInstance
      .get('/schools')
      .then((response) => {
        setSchools(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddSchool = () => {
    // Fetch updated schools and set them to state
    axiosInstance
      .get(`/schools`)
      .then((response) => {
        setSchools(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <Drawer
        title="Add School"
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
        <AddSchool onAdd={handleAddSchool} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New School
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
                placeholder="Search School"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <SchoolTable schools={schools} searchTerm={searchTerm} onDelete={handleDeleteSchool} onEdit={handleEditSchool} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default SchoolPage;
