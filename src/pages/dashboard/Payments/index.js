import React, { useState, useEffect } from 'react';
import { Box, Card, Grid, Stack, Typography } from '@mui/material';
import { Button, Input, Drawer } from 'antd';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';
import axiosInstance from 'configs/axiosConfig';
import PaymentTable from './PaymentTable';
import AddPayment from './AddPayment';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openAdd, setOpenAdd] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get('/payments');
      setPayments(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch payments');
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const showAddDrawer = () => {
    setOpenAdd(true);
  };

  const onCloseAdd = () => {
    setOpenAdd(false);
  };

  const handleAdd = () => {
    fetchPayments();
  };

  const handleEdit = () => {
    fetchPayments();
  };

  const handleDelete = () => {
    fetchPayments();
  };

  return (
    <>
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
          <Typography variant="h4">Payments</Typography>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={showAddDrawer}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            New Payment
          </Button>
        </Stack>

        <Card>
          <Grid container spacing={2} sx={{ padding: 2 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Input
                placeholder="Search payments..."
                prefix={<SearchOutlined />}
                onChange={handleSearch}
                style={{ width: '100%' }}
              />
            </Grid>
          </Grid>

          {error ? (
            <Typography color="error" sx={{ p: 2 }}>
              {error}
            </Typography>
          ) : (
            <PaymentTable
              payments={payments}
              searchTerm={searchTerm}
              onDelete={handleDelete}
              onEdit={handleEdit}
              loading={loading}
            />
          )}
        </Card>
      </Box>

      <Drawer
        title="Add Payment"
        placement="right"
        onClose={onCloseAdd}
        open={openAdd}
        width={720}
      >
        <AddPayment onAdd={handleAdd} onClose={onCloseAdd} />
      </Drawer>
    </>
  );
}
