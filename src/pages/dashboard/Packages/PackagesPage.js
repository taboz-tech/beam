import { Grid } from '@mui/material';
import PackagesTable from './PackagesTable';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useState } from 'react';
import AddPackage from './AddPackage';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';

const PackagesPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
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
        <AddPackage />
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
            <PackagesTable searchTerm={searchTerm} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default PackagesPage;
