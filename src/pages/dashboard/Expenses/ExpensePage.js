import { Grid } from '@mui/material';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space } from 'antd';
import { useEffect, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import ExpenseTable from './ExpenseTable';
import AddExpense from './AddExpense';
import axiosInstance from 'configs/axiosConfig';

const ExpensePage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDeleteExpense = () => {
    // Fetch updated expenses and set them to state
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditExpense = () => {
    // Fetch updated expenses and set them to state
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleAddExpense = () => {
    // Fetch updated expenses and set them to state
    axiosInstance
      .get(`/expenses`)
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      <Drawer
        title="Add Expense"
        width={500}
        onClose={onClose}
        open={open}
        extra={
          <Space>
            <Button>Cancel</Button>
            <Button type="primary">OK</Button>
          </Space>
        }
      >
        <AddExpense onAdd={handleAddExpense} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />
        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New Expense
              </Button>
            </Grid>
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
                  'aria-label': 'weight'
                }}
                placeholder="Search Item"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <ExpenseTable expenses={expenses} searchTerm={searchTerm} onDelete={handleDeleteExpense} onEdit={handleEditExpense} />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default ExpensePage;
