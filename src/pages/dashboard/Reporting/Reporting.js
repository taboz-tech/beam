import { Grid, Typography } from '@mui/material';
import OrdersTable from '../Dashboard/OrdersTable';
import MainCard from 'components/MainCard';
import AnalyticCard from '../Dashboard/AnalyticCards';
import ReportEmail from './ReportEmail';
import PaymentMethodChart from './PaymentMethodChart';
import RevenueChart from './RevenueBarChart';

const Reporting = () => {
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

      <Grid item xs={12} md={12} lg={12}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Transcations</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <OrdersTable />
        </MainCard>
      </Grid>

      {/* <Grid item xs={6} md={6} lg={6}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Available Item Quantites</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <Table
            columns={quantitiesColunm}
            dataSource={itemQuantites}
            size="small"
            pagination={{
              pageSize: 5
            }}
          />
        </MainCard>
      </Grid> */}

      {/* <Grid item xs={6} md={6} lg={6}>
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item>
            <Typography variant="h5">Over Stock Items</Typography>
          </Grid>
          <Grid item />
        </Grid>
        <MainCard sx={{ mt: 2 }} content={false}>
          <Table
            columns={overSockColums}
            dataSource={overStock}
            size="small"
            pagination={{
              pageSize: 5
            }}
          />
        </MainCard>
      </Grid> */}
    </Grid>
  );
};

export default Reporting;
