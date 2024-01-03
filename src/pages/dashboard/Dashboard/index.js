import { Grid, Typography, OutlinedInput, InputAdornment } from '@mui/material';
import OrdersTable from './OrdersTable';
import AnalyticCard from './AnalyticCards';
import MainCard from 'components/MainCard';
import avatar1 from 'assets/images/users/logo3.jpg';
import { Watermark } from 'antd';
import { useState } from 'react';
import { SearchOutlined } from '@mui/icons-material';

const DashboardDefault = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Watermark>
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item xs={12} sx={{ mb: -2.25 }}>
          <Typography variant="h5">Inventory Manager</Typography>
        </Grid>
        <AnalyticCard />

        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Transactions</Typography>
            </Grid>
            <Grid item />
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
                placeholder="Search Transaction"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <OrdersTable searchTerm={searchTerm} />
          </MainCard>
        </Grid>
      </Grid>

      <img
        style={{
          zIndex: 10,
          maxWidth: 400,
          display: 'block',
          margin: '0 auto'
        }}
        src={avatar1}
        alt="示例图片"
      />
    </Watermark>
  );
};

export default DashboardDefault;
