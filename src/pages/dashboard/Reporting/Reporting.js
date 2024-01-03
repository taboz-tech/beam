import { Grid, Typography } from '@mui/material';
import OrdersTable from '../Dashboard/OrdersTable';
import MainCard from 'components/MainCard';
import AnalyticCard from '../Dashboard/AnalyticCards';
import ReportEmail from './ReportEmail';
import PaymentMethodChart from './PaymentMethodChart';

const Reporting = () => {
  // const [reports, setReports] = useState(null);
  // useEffect(() => {
  //   axios
  //     .get(process.env.REACT_APP_API_BASE_URL + '/dashboard/stats')
  //     .then((response) => {
  //       setReports(response.data);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);

  // const overStock = reports?.over_stock; //array

  // const itemQuantites = reports?.item_quantities; //array//

  // //tables
  // const quantitiesColunm = [
  //   {
  //     title: 'Name',
  //     dataIndex: 'name',
  //     key: 'name'
  //   },
  //   {
  //     title: 'Quantity',
  //     dataIndex: 'quantity',
  //     key: 'quantity'
  //   }
  // ];
  // const overSockColums = [
  //   {
  //     title: 'Item ID',
  //     dataIndex: '_id',
  //     key: '_id'
  //   },
  //   {
  //     title: 'Item Name',
  //     dataIndex: 'name',
  //     key: 'name'
  //   }
  // ];

  return (
    <Grid container rowSpacing={4.5} columnSpacing={2.75}>
      <ReportEmail />
      <AnalyticCard />
      <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

      <Grid style={{ margin: '20px' }}>
        <PaymentMethodChart />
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
