import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import { Paper, Grid, Typography } from '@mui/material';
import axiosInstance from 'configs/axiosConfig.js';

const EarningsSummary = () => {
  const [topEarnings, setTopEarnings] = useState([]);
  const [leastEarnings, setLeastEarnings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const topResponse = await axiosInstance.get('analytics/earningProducts/top');
        setTopEarnings(topResponse.data);

        const leastResponse = await axiosInstance.get('analytics/earningProducts/least');
        setLeastEarnings(leastResponse.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const columns = [
    {
      title: 'Product Name',
      dataIndex: 'productName',
      key: 'productName'
    },
    {
      title: 'Total Earned',
      dataIndex: 'totalEarnings',
      key: 'totalEarnings',
      render: (text) => `$${text.toFixed(2)}`
    }
  ];

  return (
    <Grid container spacing={2} style={{ margin: '10px' }}>
      <Grid item xs={6}>
        <Paper sx={{ textAlign: 'center', padding: '16px' }}>
          <Typography variant="h6" fontWeight="bold">
            High Demanded Earnings
          </Typography>
          <Table dataSource={topEarnings} columns={columns} pagination={false} />
        </Paper>
      </Grid>

      <Grid item xs={6}>
        <Paper sx={{ textAlign: 'center', padding: '16px' }}>
          <Typography variant="h6" fontWeight="bold">
            Least Demanded Products
          </Typography>
          <Table dataSource={leastEarnings} columns={columns} pagination={false} />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default EarningsSummary;
