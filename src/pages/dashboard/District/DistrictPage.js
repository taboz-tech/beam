import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import DistrictTable from './DistrictTable';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import AddDistrict from './AddDistrict';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';

const DistrictPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    fetchDistricts();
  }, []);

  const fetchDistricts = () => {
    axiosInstance
      .get('/districts')
      .then((response) => {
        setDistricts(response.data.districts);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDeleteDistrict = () => {
    fetchDistricts();
  };

  const handleEditDistrict = () => {
    fetchDistricts();
  };

  const handleAddDistrict = () => {
    fetchDistricts();
  };

  const handleToggleStatus = (districtId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

    axiosInstance
      .put(`/districts/${districtId}`, { status: newStatus })
      .then(() => {
        // Update the districts' status in the state
        setDistricts((prevDistricts) =>
          prevDistricts.map((district) => (district._id === districtId ? { ...district, status: newStatus } : district))
        );
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Drawer
        title="Add District"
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
        <AddDistrict onAdd={handleAddDistrict} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New District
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
                placeholder="Search District"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <DistrictTable
              districts={districts}
              searchTerm={searchTerm}
              onDelete={handleDeleteDistrict}
              onEdit={handleEditDistrict}
              onStatusUpdate={handleToggleStatus}
            />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default DistrictPage;
