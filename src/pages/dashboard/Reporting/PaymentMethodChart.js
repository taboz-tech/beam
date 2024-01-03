import React, { useState, useEffect } from 'react';
import axiosInstance from 'configs/axiosConfig';
import { Container, Grid, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import PieChartComponent from 'components/cards/statistics/PieChart';

const PaymentMethodChart = () => {
  const [paymentMethodData, setPaymentMethodData] = useState([]);
  const [selectedRange, setSelectedRange] = useState('today'); // Default range

  const handleRangeChange = (event) => {
    setSelectedRange(event.target.value);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(`/analytics/paymentMode?range=${selectedRange}`);
        setPaymentMethodData(response.data);
      } catch (error) {
        console.error('Error fetching payment method data:', error);
      }
    };

    fetchData();
  }, [selectedRange]);

  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];

  return (
    <Container>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <FormControl>
            <InputLabel htmlFor="range-selector">Select Range</InputLabel>
            <Select
              value={selectedRange}
              onChange={handleRangeChange}
              label="Select Range"
              inputProps={{
                id: 'range-selector'
              }}
            >
              <MenuItem value="today">Today</MenuItem>
              <MenuItem value="currentMonth">Current Month</MenuItem>
              <MenuItem value="currentWeek">Current Week</MenuItem>
              <MenuItem value="currentYear">Current Year</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <PieChartComponent
            data={paymentMethodData}
            dataKey="totalRevenue"
            nameKey="_id"
            colors={colors}
            title="Payment Method Distribution"
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default PaymentMethodChart;
