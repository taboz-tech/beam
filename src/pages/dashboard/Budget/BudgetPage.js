import React, { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import BudgetTable from './BudgetTable';
import MainCard from 'components/MainCard';
import { Button, Drawer, Space, Select } from 'antd';
import AddBudget from './AddBudget';
import { SearchOutlined } from '@ant-design/icons';
import { InputAdornment, OutlinedInput } from '@mui/material';
import axiosInstance from 'configs/axiosConfig';

const { Option } = Select;

const BudgetPage = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [budgets, setBudgets] = useState([]);
  const [fiscalYearFilter, setFiscalYearFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [fiscalYears, setFiscalYears] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fixed issue: Use a constant instead of state if you're not updating it
  const categories = ['Tuition', 'Exam Fees', 'Sports Fees'];

  useEffect(() => {
    fetchBudgets();
  }, [fiscalYearFilter, categoryFilter, statusFilter]);

  useEffect(() => {
    // Extract unique fiscal years from budgets after they're loaded
    if (budgets.length > 0) {
      const uniqueYears = [...new Set(budgets.map((budget) => budget.fiscalYear))];
      setFiscalYears(uniqueYears);
    }
  }, [budgets]);

  // Fix: Make sure fetchBudgets doesn't return a Promise to render
  const fetchBudgets = () => {
    setLoading(true);
    let url = '/budget-allocations';
    const params = [];

    if (fiscalYearFilter) params.push(`fiscalYear=${fiscalYearFilter}`);
    if (categoryFilter) params.push(`category=${categoryFilter}`);
    if (statusFilter) params.push(`status=${statusFilter}`);

    if (params.length > 0) {
      url += `?${params.join('&')}`;
    }

    axiosInstance
      .get(url)
      .then((response) => {
        setBudgets(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  };

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Fix: Make sure these handlers don't return Promises
  const handleDeleteBudget = () => {
    fetchBudgets();
  };

  const handleEditBudget = () => {
    fetchBudgets();
  };

  const handleAddBudget = () => {
    fetchBudgets();
  };

  const handleFiscalYearChange = (value) => {
    setFiscalYearFilter(value);
  };

  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
  };

  return (
    <>
      <Drawer
        title="Add Budget Allocation"
        width={500}
        onClose={onClose}
        open={open}
        extra={
          <Space>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="primary" onClick={onClose}>
              OK
            </Button>
          </Space>
        }
      >
        <AddBudget onAdd={handleAddBudget} onClose={onClose} />
      </Drawer>

      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Button variant="contained" color="primary" onClick={showDrawer}>
                New Budget Allocation
              </Button>
            </Grid>
            <Grid item>
              <Space size="middle">
                <Select
                  placeholder="Fiscal Year"
                  style={{ width: 150 }}
                  onChange={handleFiscalYearChange}
                  value={fiscalYearFilter || undefined}
                  allowClear
                >
                  {fiscalYears.map((year) => (
                    <Option key={year} value={year}>
                      {year}
                    </Option>
                  ))}
                </Select>
                <Select
                  placeholder="Category"
                  style={{ width: 150 }}
                  onChange={handleCategoryChange}
                  value={categoryFilter || undefined}
                  allowClear
                >
                  {categories.map((category) => (
                    <Option key={category} value={category}>
                      {category}
                    </Option>
                  ))}
                </Select>
                <Select
                  placeholder="Status"
                  style={{ width: 150 }}
                  onChange={handleStatusChange}
                  value={statusFilter || undefined}
                  allowClear
                >
                  <Option value="pending">Pending</Option>
                  <Option value="approved">Approved</Option>
                  <Option value="disbursed">Disbursed</Option>
                  <Option value="completed">Completed</Option>
                </Select>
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
                  placeholder="Search Budget"
                  value={searchTerm}
                  onChange={handleSearch}
                />
              </Space>
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <BudgetTable
              budgets={budgets}
              searchTerm={searchTerm}
              onDelete={handleDeleteBudget}
              onEdit={handleEditBudget}
              loading={loading}
            />
          </MainCard>
        </Grid>
      </Grid>
    </>
  );
};

export default BudgetPage;
