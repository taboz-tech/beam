import { Grid } from '@mui/material';
import PackagesTable from './PackagesTable';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import AddPackage from './AddPackage';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';

const PackagesPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [packages, setPackages] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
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

  const handleDeletePackage = () => {
    // Fetch updated Package and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleUpdatePackage = () => {
    // Fetch updated Packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditPackage = () => {
    // Fetch updated packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddPackage = () => {
    // Fetch updated packages and set them to state
    axiosInstance
      .get(`/packages`)
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handlePackageAssignment = () => {
    // Fetch updated packages and set them to state
    axiosInstance
      .get('/packages')
      .then((response) => {
        setPackages(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Drawer
        title="Add Package"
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
        <AddPackage onAdd={handleAddPackage} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New Package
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
                placeholder="Search Package"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <PackagesTable
              packages={packages}
              searchTerm={searchTerm}
              onDelete={handleDeletePackage}
              onEdit={handleEditPackage}
              onUpdate={handleUpdatePackage}
              onPackageAssignement={handlePackageAssignment}
            />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default PackagesPage;
