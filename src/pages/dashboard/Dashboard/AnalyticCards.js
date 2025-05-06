import { useState, useEffect } from 'react';
import { Grid, Container, Typography, Paper, Box, Tab, Tabs, CircularProgress } from '@mui/material';
import {
  PieChart,
  Pie,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer
} from 'recharts';
import { Table } from 'antd';
import axiosInstance from 'configs/axiosConfig';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';

// Custom components for interactive data display
const TabPanel = (props) => {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} id={`tabpanel-${index}`} aria-labelledby={`tab-${index}`} {...other}>
      {value === index && <Box p={3}>{children}</Box>}
    </div>
  );
};

// Safe number formatter to handle null/undefined values
const formatCurrency = (value) => {
  if (value === null || value === undefined) {
    return '$0';
  }
  return `$${value.toLocaleString()}`;
};

// Loading skeleton for the analytics cards
const LoadingSkeleton = () => (
  <Container>
    <Box sx={{ py: 8 }}>
      <Grid container spacing={3} justifyContent="center">
        <Grid item xs={12} textAlign="center" sx={{ mb: 4 }}>
          <CircularProgress size={60} thickness={4} sx={{ color: 'primary.main' }} />
          <Typography variant="h5" sx={{ mt: 2, fontWeight: 500 }}>
            Preparing your analytics dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Fetching the latest data for your insights...
          </Typography>
        </Grid>

        {/* Skeleton cards */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {[1, 2, 3, 4].map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item}>
              <Paper
                sx={{
                  p: 2.5,
                  height: '120px',
                  animation: 'pulse 1.5s infinite ease-in-out',
                  '@keyframes pulse': {
                    '0%': { opacity: 0.6 },
                    '50%': { opacity: 0.8 },
                    '100%': { opacity: 0.6 }
                  }
                }}
              />
            </Grid>
          ))}
        </Grid>

        {/* Skeleton charts */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {[1, 2].map((item) => (
            <Grid item xs={12} md={6} key={`chart-${item}`}>
              <Paper
                sx={{
                  p: 2,
                  height: '350px',
                  animation: 'pulse 1.5s infinite ease-in-out',
                  animationDelay: `${item * 0.2}s`,
                  '@keyframes pulse': {
                    '0%': { opacity: 0.6 },
                    '50%': { opacity: 0.8 },
                    '100%': { opacity: 0.6 }
                  }
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Box>
  </Container>
);

// Then update the BudgetBalanceChart component to receive formatCurrency as a prop
const BudgetBalanceChart = ({ budgetBalanceSummary }) => {
  if (!budgetBalanceSummary) return null;

  const { totalAllocated, totalUtilized, totalBalance } = budgetBalanceSummary;

  // Create data for the pie chart
  const budgetData = [
    { name: 'Utilized', value: totalUtilized },
    { name: 'Balance', value: totalBalance }
  ];

  // Custom colors for pie chart
  const COLORS = ['#00C49F', '#0088FE'];

  return (
    <Paper sx={{ p: 2, height: '100%' }}>
      <Typography variant="h6" gutterBottom>
        Budget Balance
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Total Allocated: {formatCurrency(totalAllocated)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Utilization Rate: {(budgetBalanceSummary.utilizationRate || 0).toFixed(2)}%
        </Typography>
      </Box>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={budgetData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {budgetData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${formatCurrency(value)}`, 'Amount']} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
};

// Similarly, update the CategoryBreakdownTable component
const CategoryBreakdownTable = ({ budgetUtilizationData }) => {
  if (!budgetUtilizationData || !budgetUtilizationData.length) return null;

  const columns = [
    { title: 'Category', dataIndex: 'category', key: 'category' },
    {
      title: 'Allocated',
      dataIndex: 'allocated',
      key: 'allocated',
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Utilized',
      dataIndex: 'utilized',
      key: 'utilized',
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Utilization Rate',
      dataIndex: 'utilizationRate',
      key: 'utilizationRate',
      render: (value) => `${value !== undefined ? value.toFixed(2) : '0.00'}%`
    }
  ];

  return <Table dataSource={budgetUtilizationData} columns={columns} pagination={false} rowKey="category" />;
};

const DashboardAnalytics = () => {
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentTab, setCurrentTab] = useState(0);
  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF5733', '#C70039', '#900C3F', '#581845', '#32a852'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get('analytics');
        setAnalytics(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching analytics data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  const { userStats, dashboardStats } = analytics;

  // Format data for charts
  const userRoleDistributionData =
    userStats?.userRoleDistribution?.map((role) => ({
      name: role._id,
      value: role.count
    })) || [];

  const userActivityData = userStats?.userActivityData || [];

  const monthlyPaymentsData =
    dashboardStats?.paymentAnalytics?.monthlyPayments?.map((item) => ({
      month: getMonthName(item._id),
      amount: item.total
    })) || [];

  const paymentsByTypeData =
    dashboardStats?.paymentAnalytics?.paymentsByType?.map((item) => ({
      name: item._id,
      value: item.total
    })) || [];

  const paymentMethodData =
    dashboardStats?.paymentAnalytics?.paymentMethodDistribution?.map((item) => ({
      name: item._id,
      value: item.total
    })) || [];

  const budgetUtilizationData = dashboardStats?.budgetAnalytics?.budgetUtilizationByCategory || [];
  const budgetBalanceSummary = dashboardStats?.budgetAnalytics?.budgetBalanceSummary;

  // Create data for category breakdown bar chart
  const categoryBarData = budgetUtilizationData.map((item) => ({
    name: item.category,
    allocated: item.allocated,
    utilized: item.utilized,
    balance: item.balance
  }));

  // Safe number formatter to handle null/undefined values
  const formatCurrency = (value) => {
    if (value === null || value === undefined) {
      return '$0';
    }
    return `$${value.toLocaleString()}`;
  };

  const formatNumber = (value) => {
    if (value === null || value === undefined) {
      return '0';
    }
    return value.toLocaleString();
  };

  const schoolFundingColumns = [
    {
      title: 'School Name',
      dataIndex: 'schoolName',
      key: 'schoolName',
      sorter: (a, b) => a.schoolName?.localeCompare(b.schoolName || '')
    },
    {
      title: 'District',
      dataIndex: 'districtName',
      key: 'districtName',
      sorter: (a, b) => a.districtName?.localeCompare(b.districtName || '')
    },
    {
      title: 'Region/Province',
      dataIndex: 'region',
      key: 'region',
      render: (_, record) => `${record.region || 'N/A'}, ${record.province || 'N/A'}`
    },
    {
      title: 'Total Funding',
      dataIndex: 'totalFunding',
      key: 'totalFunding',
      sorter: (a, b) => (a.totalFunding || 0) - (b.totalFunding || 0),
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Students Paid',
      dataIndex: 'paidStudentsCount',
      key: 'paidStudentsCount',
      sorter: (a, b) => (a.paidStudentsCount || 0) - (b.paidStudentsCount || 0),
      render: (value) => formatNumber(value)
    },
    {
      title: 'Avg. Payment',
      dataIndex: 'averagePayment',
      key: 'averagePayment',
      sorter: (a, b) => (a.averagePayment || 0) - (b.averagePayment || 0),
      render: (value) => formatCurrency(value)
    }
  ];

  const provinceFundingColumns = [
    {
      title: 'Province',
      dataIndex: 'province',
      key: 'province'
    },
    {
      title: 'Total Funding',
      dataIndex: 'totalFunding',
      key: 'totalFunding',
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Schools Count',
      dataIndex: 'schoolCount',
      key: 'schoolCount',
      render: (value) => formatNumber(value)
    }
  ];

  const topSchoolsColumns = [
    {
      title: 'School Name',
      dataIndex: 'schoolName',
      key: 'schoolName'
    },
    {
      title: 'Total Amount',
      dataIndex: 'totalFunding',
      key: 'totalFunding',
      render: (value) => formatCurrency(value)
    },
    {
      title: 'Student Count',
      dataIndex: 'totalStudents',
      key: 'totalStudents',
      render: (value) => formatNumber(value)
    },
    {
      title: 'Amount Per Student',
      dataIndex: 'amountPerStudent',
      key: 'amountPerStudent',
      render: (value) => formatCurrency(value)
    }
  ];

  const recentPaymentsColumns = [
    {
      title: 'Student',
      dataIndex: 'student',
      key: 'student',
      render: (student) => (student ? `${student.firstname} ${student.lastname}` : 'N/A')
    },
    {
      title: 'School',
      dataIndex: 'school',
      key: 'school',
      render: (school) => (school ? school.name : 'N/A')
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => formatCurrency(amount)
    },
    {
      title: 'Date',
      dataIndex: 'paymentDate',
      key: 'paymentDate',
      render: (date) => (date ? new Date(date).toLocaleDateString() : 'N/A')
    }
  ];

  return (
    <Container maxWidth="xl">
      <Typography variant="h4" sx={{ mb: 3, mt: 2 }}>
        Dashboard Analytics
      </Typography>

      {/* Top Stats Overview Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticEcommerce
            title="Total Users"
            count={userStats?.overview?.loggedInUsersCount || 0}
            percentage={`${userStats?.overview?.loggedInUsersTodayCount || 0} Active`}
            extra={Math.abs(userStats?.overview?.percentageChangeFromYesterday || 0).toFixed(2)}
            extraText={
              userStats?.overview?.percentageChangeFromYesterday >= 0 ? 'Active Users Increased By ' : 'Active Users Decreased By '
            }
            todayText="Today"
            isLoss={userStats?.overview?.percentageChangeFromYesterday < 0}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticEcommerce
            title="Total Students"
            count={dashboardStats?.systemOverview?.totalStudents || 0}
            percentage={`${dashboardStats?.systemOverview?.paidStudentsCount || 0} Paid`}
            extra={dashboardStats?.systemOverview?.paymentCoverage?.toFixed(2) || '0'}
            extraText="Payment Coverage "
            todayText="%"
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticEcommerce
            title="Total Payment Amount"
            count={dashboardStats?.systemOverview?.totalPaymentAmount || 0}
            percentage={`$${formatNumber(dashboardStats?.systemOverview?.currentMonthAmount) || 0}`}
            extra={Math.abs(dashboardStats?.systemOverview?.monthOverMonthChange || 0).toFixed(2)}
            extraText={dashboardStats?.systemOverview?.monthOverMonthChange >= 0 ? 'Increased By ' : 'Decreased By '}
            todayText="This Month"
            isLoss={dashboardStats?.systemOverview?.monthOverMonthChange < 0}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <AnalyticEcommerce
            title="Budget Utilization"
            count={dashboardStats?.systemOverview?.budgetUtilizationRate?.toFixed(2) || 0}
            percentage={`$${formatNumber(dashboardStats?.systemOverview?.totalAllocatedBudget) || 0}`}
            extra={formatCurrency(dashboardStats?.systemOverview?.totalBalance || 0)}
            extraText="Budget Balance"
            todayText="% Utilized"
            color="primary"
          />
        </Grid>
      </Grid>

      {/* System Overview */}
      <Paper sx={{ mb: 4 }}>
        <Box sx={{ width: '100%' }}>
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="User Analytics" />
            <Tab label="Payment Analytics" />
            <Tab label="Budget & Funding" />
            <Tab label="Schools & Geography" />
          </Tabs>

          {/* User Analytics Tab */}
          <TabPanel value={currentTab} index={0}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, height: '100%' }}>
                  <Typography variant="h6" gutterBottom>
                    User Role Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={userRoleDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {userRoleDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value} users`, 'Count']} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, height: '100%' }}>
                  <Typography variant="h6" gutterBottom>
                    User Activity (Last 7 Days)
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={userActivityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${value} users`, 'Active Users']} />
                      <Legend />
                      <Line type="monotone" dataKey="count" stroke="#0088FE" name="Active Users" />
                    </LineChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    User Statistics
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="h3">{userStats?.overview?.activeUsers || 0}</Typography>
                        <Typography variant="body1">Active Users</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="h3">{userStats?.overview?.inactiveUsers || 0}</Typography>
                        <Typography variant="body1">Inactive Users</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Box sx={{ textAlign: 'center', p: 2 }}>
                        <Typography variant="h3">{userStats?.overview?.recentRegistrations || 0}</Typography>
                        <Typography variant="body1">New Users (30 days)</Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Payment Analytics Tab */}
          <TabPanel value={currentTab} index={1}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, height: '100%' }}>
                  <Typography variant="h6" gutterBottom>
                    Monthly Payments (This Year)
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyPaymentsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']} />
                      <Legend />
                      <Bar dataKey="amount" name="Total Amount" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, height: '100%' }}>
                  <Typography variant="h6" gutterBottom>
                    Payment Types Distribution
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={paymentsByTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {paymentsByTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Recent Payments
                  </Typography>
                  <Table
                    dataSource={dashboardStats?.recentActivity?.recentPayments || []}
                    columns={recentPaymentsColumns}
                    pagination={{ pageSize: 5 }}
                    rowKey="_id"
                  />
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Budget & Funding Tab */}
          <TabPanel value={currentTab} index={2}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <BudgetBalanceChart budgetBalanceSummary={budgetBalanceSummary} />
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2, height: '100%' }}>
                  <Typography variant="h6" gutterBottom>
                    Payment Methods
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={paymentMethodData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {paymentMethodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${formatCurrency(value)}`, 'Amount']} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12} md={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Category Budget Breakdown
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryBarData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`${formatCurrency(value)}`, '']} />
                      <Legend />
                      <Bar dataKey="allocated" name="Allocated" fill="#8884d8" />
                      <Bar dataKey="utilized" name="Utilized" fill="#82ca9d" />
                      <Bar dataKey="balance" name="Balance" fill="#ffc658" />
                    </BarChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Budget Utilization by Category
                  </Typography>
                  <CategoryBreakdownTable budgetUtilizationData={budgetUtilizationData} />
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Schools & Geography Tab */}
          <TabPanel value={currentTab} index={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    School Funding Statistics
                  </Typography>
                  <Table
                    dataSource={dashboardStats?.schoolFundingTable || []}
                    columns={schoolFundingColumns}
                    pagination={{ pageSize: 5 }}
                    rowKey={(record) => record._id || Math.random().toString(36).substring(2, 11)}
                    scroll={{ x: 900 }}
                    locale={{ emptyText: 'No data available' }}
                  />
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Province Funding Distribution
                  </Typography>
                  <Table
                    dataSource={dashboardStats?.geographicDistribution?.provinceFundingDistribution || []}
                    columns={provinceFundingColumns}
                    pagination={{ pageSize: 5 }}
                    rowKey={(record) => record.province || Math.random().toString(36).substring(2, 11)}
                    locale={{ emptyText: 'No data available' }}
                  />
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Top Performing Schools
                  </Typography>
                  <Table
                    dataSource={dashboardStats?.schoolPerformance?.topPerformingSchools || []}
                    columns={topSchoolsColumns}
                    pagination={false}
                    rowKey={(record) => record.schoolName || Math.random().toString(36).substring(2, 11)}
                    locale={{ emptyText: 'No data available' }}
                  />
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>
        </Box>
      </Paper>
    </Container>
  );
};

// Helper function to convert month number to name
function getMonthName(monthNum) {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return months[monthNum - 1] || `Month ${monthNum}`;
}

export default DashboardAnalytics;
