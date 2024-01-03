import React, { useState, useEffect } from 'react';
import axiosInstance from 'configs/axiosConfig';
import CustomBarChart from 'components/cards/statistics/CustomBarChart';
import { Container, FormControl, InputLabel, Select, MenuItem, Grid } from '@mui/material';

const RevenueChart = () => {
  const [timeInterval, setTimeInterval] = useState('month');
  const [revenueData, setRevenueData] = useState([]);

  useEffect(() => {
    const fetchRevenueData = async () => {
      try {
        const response = await axiosInstance.get(`/analytics/revenueStats/${timeInterval}`);
        setRevenueData(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRevenueData();
  }, [timeInterval]);

  const handleTimeIntervalChange = (event) => {
    setTimeInterval(event.target.value);
  };

  const mapDataToChartFormat = () => {
    return revenueData.map((dataPoint) => {
      let xLabel;

      if (timeInterval === 'week') {
        xLabel = `${dataPoint.day}`;
      } else if (timeInterval === 'month') {
        xLabel = `Wk${dataPoint.weekNumber}`;
      } else if (timeInterval === 'year') {
        const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        xLabel = monthNamesShort[dataPoint.monthNumber - 1];
      }

      return {
        x: xLabel,
        Revenue: dataPoint.totalRevenue
      };
    });
  };

  return (
    <Container>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <FormControl>
            <InputLabel id="time-interval-label">Select Time Interval</InputLabel>
            <Select labelId="time-interval-label" id="time-interval-select" value={timeInterval} onChange={handleTimeIntervalChange}>
              <MenuItem value="week">Week</MenuItem>
              <MenuItem value="month">Month</MenuItem>
              <MenuItem value="year">Year</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <CustomBarChart
            title={`Revenue Chart - ${timeInterval.charAt(0).toUpperCase() + timeInterval.slice(1)}`}
            data={mapDataToChartFormat()}
            dataKey="Revenue"
            fill="#3051e3"
            xAxisDataKey="x"
            yAxisLabel="Total Revenue"
            xAxisLabel="Your X-Axis Label"
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default RevenueChart;
