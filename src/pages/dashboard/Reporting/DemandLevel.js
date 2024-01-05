import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import { Paper, Grid, Typography } from '@mui/material';
import axiosInstance from 'configs/axiosConfig.js';

const ProductSalesSummary = () => {
  const [topProducts, setTopProducts] = useState([]);
  const [leastProducts, setLeastProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const topResponse = await axiosInstance.get('analytics/Products/top');
        setTopProducts(topResponse.data);

        const leastResponse = await axiosInstance.get('analytics/Products/least');
        setLeastProducts(leastResponse.data);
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
      title: 'Total Quantity Sold',
      dataIndex: 'totalQuantitySold',
      key: 'totalQuantitySold'
    }
  ];

  return (
    <Grid container spacing={2} style={{ margin: '10px' }}>
      <Grid item xs={6}>
        <Paper sx={{ textAlign: 'center', padding: '16px' }}>
          <Typography variant="h6" fontWeight="bold">
            High Demanded Products
          </Typography>
          <Table dataSource={topProducts} columns={columns} pagination={false} />
        </Paper>
      </Grid>

      <Grid item xs={6}>
        <Paper sx={{ textAlign: 'center', padding: '16px' }}>
          <Typography variant="h6" fontWeight="bold">
            Least Demanded Products
          </Typography>
          <Table dataSource={leastProducts} columns={columns} pagination={false} />
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ProductSalesSummary;
