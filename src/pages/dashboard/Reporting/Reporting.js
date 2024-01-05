import { Grid, Typography, OutlinedInput, InputAdornment } from '@mui/material';
import OrdersTable from '../Dashboard/OrdersTable';
import AnalyticCard from '../Dashboard/AnalyticCards';
import ReportEmail from './ReportEmail';
import PaymentMethodChart from './PaymentMethodChart';
import RevenueChart from './RevenueBarChart';
import ProductSalesSummary from './DemandLevel';
import EarningsSummary from './EarningTable';
import { SearchOutlined } from '@mui/icons-material';
import { useState } from 'react';

const Reporting = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      <ReportEmail />
      <AnalyticCard />
      <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

      <Grid container spacing={2} style={{ margin: '20px' }}>
        <Grid item>
          <PaymentMethodChart />
        </Grid>
        <Grid item>
          <RevenueChart />
        </Grid>
      </Grid>
      <ProductSalesSummary />
      <EarningsSummary />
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

      <OrdersTable searchTerm={searchTerm} />
    </Grid>
  );
};

export default Reporting;
