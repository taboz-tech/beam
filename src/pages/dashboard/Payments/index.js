import React, { useState, useEffect } from 'react';
import { Grid, InputAdornment, OutlinedInput } from '@mui/material';
import { Button, Drawer, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import axiosInstance from 'configs/axiosConfig';
import PaymentTable from './PaymentTable';
import AddPayment from './AddPayment';
import MainCard from 'components/MainCard';
import { useSelector } from 'react-redux';

export default function Payments() {
  // Get user roles from Redux store
  const userRoles = useSelector((state) => state.auth.role);
  
  // Check user permissions
  const isAuditor = userRoles.includes('auditor');

  const [payments, setPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openAdd, setOpenAdd] = useState(false);

  const fetchPayments = async () => {
    try {
      const response = await axiosInstance.get('/payments');
      setPayments(response.data);
    } catch (err) {
      console.error('Error fetching payments:', err);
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
    setOpenAdd(false);
  };

  const handleEdit = () => {
    fetchPayments();
  };

  const handleDelete = () => {
    fetchPayments();
  };

  // Filter payments based on the search term
  const filteredPayments = payments.filter((payment) => payment.school.name?.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      <Drawer
        title="Add Payment"
        width={500}
        onClose={onCloseAdd}
        open={openAdd}
        extra={
          <Space>
            <Button onClick={onCloseAdd}>Cancel</Button>
            <Button type="primary" onClick={handleAdd}>
              OK
            </Button>
          </Space>
        }
      >
        <AddPayment onAdd={handleAdd} onClose={onCloseAdd} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />
        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            {/* Only show the New Payment button if the user is not an auditor */}
            {!isAuditor && (
              <Grid item>
                <Button variant="contained" color="primary" onClick={showAddDrawer}>
                  New Payment
                </Button>
              </Grid>
            )}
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
                  'aria-label': 'search'
                }}
                placeholder="Search Payment"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <PaymentTable payments={filteredPayments} onDelete={handleDelete} onEdit={handleEdit} searchTerm={searchTerm} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
}