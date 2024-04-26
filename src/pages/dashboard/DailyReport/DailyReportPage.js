import { Grid } from '@mui/material';
import MainCard from 'components/MainCard';
import { useEffect, useState } from 'react';
import DailyReportTable from './DailyReportTable';
import { DatePicker } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import axiosInstance from 'configs/axiosConfig';
import moment from 'moment';
import { Button } from 'antd';
import { handleDownloadPDF } from './DailyReportPDF';

const DailyReportPage = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axiosInstance
      .get('/reports')
      .then((response) => {
        setReports(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleDateChange = (date, type) => {
    if (type === 'start') {
      setStartDate(date);
    } else if (type === 'end') {
      setEndDate(date);
    }
  };

  const handleDownload = async () => {
    handleDownloadPDF(filteredReports);
  };
  // Filter reports based on the provided date range
  const filteredReports = reports.filter((report) => {
    if (startDate && endDate) {
      const createdAt = moment(report.createdAt);
      // Check if the report's date is within the provided start and end dates
      return createdAt.isSameOrAfter(moment(startDate)) && createdAt.isSameOrBefore(moment(endDate));
    }
    // If the date range is not provided, return true to include all records
    return true;
  });

  return (
    <>
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item xs={12} md={6}>
              <Grid container spacing={1}>
                <Grid item xs={6} md={6}>
                  <LocalizationProvider dateAdapter={AdapterMoment}>
                    <DatePicker
                      label="Start Date"
                      value={startDate}
                      onChange={(date) => handleDateChange(date, 'start')}
                      inputFormat="MM/dd/yyyy"
                      variant="inline"
                      size="small"
                    />
                  </LocalizationProvider>
                </Grid>

                <Grid item xs={6} md={6}>
                  <LocalizationProvider dateAdapter={AdapterMoment}>
                    <DatePicker
                      label="End Date"
                      value={endDate}
                      onChange={(date) => handleDateChange(date, 'end')}
                      inputFormat="MM/dd/yyyy"
                      variant="inline"
                      size="small"
                    />
                  </LocalizationProvider>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md="auto" sx={{ marginTop: { xs: '10px', md: '0px' } }}>
              <Button variant="contained" color="primary" onClick={handleDownload}>
                Download
              </Button>
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <DailyReportTable filteredReports={filteredReports} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default DailyReportPage;
