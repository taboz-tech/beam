import { Grid, Typography } from '@mui/material';
import AnalyticCard from './AnalyticCards';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import { Watermark } from 'antd';

const DashboardDefault = () => {

  return (
    <Watermark>
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item xs={12} sx={{ mb: -2.25 }}>
          <Typography variant="h5">Hot Courier</Typography>
        </Grid>
        <AnalyticCard />

        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />
      </Grid>

      <img
        style={{
          zIndex: 10,
          maxWidth: 400,
          display: 'block',
          margin: '0 auto'
        }}
        src={avatar1}
        alt="Hot Courier"
      />
    </Watermark>
  );
};

export default DashboardDefault;
