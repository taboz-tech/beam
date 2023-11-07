import React, { useState } from 'react';
import { Grid, Button, Drawer, Space } from 'antd';
import ExpenseTable from './ExpenseTable';
import AddExpense from './AddExpense';

const ExpensePage = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Drawer
        title="Add Expense"
        width={500}
        onClose={onClose}
        visible={open}
        footer={
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary">OK</Button>
          </Space>
        }
      >
        <AddExpense />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button type="primary" onClick={showDrawer}>
                New Expense
              </Button>
            </Grid>
          </Grid>
          <ExpenseTable />
        </Grid>
      </Grid>
    </>
  );
};

export default ExpensePage;
