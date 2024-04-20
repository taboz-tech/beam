import { Grid } from '@mui/material';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import { useEffect, useState } from 'react';
import axiosInstance from 'configs/axiosConfig';
import PieChartComponent from 'components/cards/statistics/PieChart';
import { Container } from '@mui/material';
import { Table } from 'antd';
import moment from 'moment';
import CustomCard from 'components/cards/statistics/CustomCard';

const AnalyticCard = () => {
  const [dashboardStats, setDashboardStats] = useState({});
  const [dailyReport, setDailyReport] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('analytics/stats');
        setDashboardStats(response.data);
        setDailyReport(response.data.dailyReport);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const totalUsers = dashboardStats?.userStats?.loggedInUsersCount;
  const loggedInToday = dashboardStats?.userStats?.loggedInUsersTodayCount;
  const todayLoggedIn = `${loggedInToday} Active`;
  const percentageChange = dashboardStats?.userStats?.percentageChangeFromYesterday;
  const totalSales = dashboardStats?.totalSales;
  const totalExpenses = dashboardStats?.totalExpenses;

  let userAbsolutePercentageChange;

  if (percentageChange !== undefined) {
    userAbsolutePercentageChange = Math.abs(percentageChange).toFixed(2);
  } else {
    // Handle the case where percentageChange is undefined
    userAbsolutePercentageChange = 0; // or any other appropriate value
  }
  let isDecrease;

  if (percentageChange > 0) {
    isDecrease = false;
  } else if (percentageChange < 0) {
    isDecrease = true;
  } else {
    // If percentageChange is 0, it can be considered as neither Decrease nor decrease
    isDecrease = false; // or you can set it to false or true depending on your specific requirement
  }

  let userStatement;
  if (isDecrease) {
    userStatement = 'Active Users Decreased By ';
  } else {
    userStatement = 'Active User Increased By ';
  }

  const todayPackages = dashboardStats?.packageStats?.todayCount;
  const todayPackagesPercentage = dashboardStats?.packageStats?.todayPercentageChange;

  let todayPackageAbsolutePercentageChange;

  if (todayPackagesPercentage !== undefined) {
    todayPackageAbsolutePercentageChange = Math.abs(todayPackagesPercentage).toFixed(2);
  } else {
    todayPackageAbsolutePercentageChange = 0; // or any other appropriate value
  }
  const todayPackageChange = `Percentage ${todayPackageAbsolutePercentageChange}`;

  let todayIsDecrease;

  if (todayPackagesPercentage > 0) {
    todayIsDecrease = false;
  } else if (todayPackagesPercentage < 0) {
    todayIsDecrease = true;
  } else {
    // If todayPackagesPercentage is 0, it can be considered as neither Decrease nor decrease
    todayIsDecrease = false; // or you can set it to false or true depending on your specific requirement
  }

  let todayPackageStatement;
  if (todayIsDecrease) {
    todayPackageStatement = 'New Packages Decreased By ';
  } else {
    todayPackageStatement = 'New Packages Increased By ';
  }

  const weeklyPackages = dashboardStats?.packageStats?.thisWeekCount;
  const weeklyPackagesPercentage = dashboardStats?.packageStats?.weekPercentageChange;

  let weeklyPackageAbsolutePercentageChange;

  if (weeklyPackagesPercentage !== undefined) {
    weeklyPackageAbsolutePercentageChange = Math.abs(weeklyPackagesPercentage).toFixed(2);
  } else {
    weeklyPackageAbsolutePercentageChange = 0; // or any other appropriate value
  }

  const weeklyPackageChange = `Percentage ${weeklyPackageAbsolutePercentageChange}`;

  let weeklyIsDecrease;

  if (weeklyPackagesPercentage > 0) {
    weeklyIsDecrease = false;
  } else if (weeklyPackagesPercentage < 0) {
    weeklyIsDecrease = true;
  } else {
    // If weeklyPackagesPercentage is 0, it can be considered as neither Decrease nor decrease
    weeklyIsDecrease = false; // or you can set it to false or true depending on your specific requirement
  }

  let weeklyPackageStatement;
  if (weeklyIsDecrease) {
    weeklyPackageStatement = 'New Packages Decreased By ';
  } else {
    weeklyPackageStatement = 'New Packages Increased By ';
  }

  const monthlyPackages = dashboardStats?.packageStats?.thisMonthCount;
  const monthlyPackagesPercentage = dashboardStats?.packageStats?.monthPercentageChange;

  let monthlyPackageAbsolutePercentageChange;

  if (monthlyPackagesPercentage !== undefined) {
    monthlyPackageAbsolutePercentageChange = Math.abs(monthlyPackagesPercentage).toFixed(2);
  } else {
    monthlyPackageAbsolutePercentageChange = 0; // or any other appropriate value
  }

  const monthlyPackageChange = `Percentage ${monthlyPackageAbsolutePercentageChange}`;

  let monthlyIsDecrease;

  if (monthlyPackagesPercentage > 0) {
    monthlyIsDecrease = false;
  } else if (monthlyPackagesPercentage < 0) {
    monthlyIsDecrease = true;
  } else {
    // If monthlyPackagesPercentage is 0, it can be considered as neither Decrease nor decrease
    monthlyIsDecrease = false; // or you can set it to false or true depending on your specific requirement
  }

  let monthlyPackageStatement;
  if (monthlyIsDecrease) {
    monthlyPackageStatement = 'New Packages Decreased By ';
  } else {
    monthlyPackageStatement = 'New Packages Increased By ';
  }

  const deliveryStatusData = Object.entries(dashboardStats?.deliveryStatus || {}).map(([name, value]) => ({ name, value }));
  const mostCommonSenderLocations = dashboardStats?.commonLocations?.mostCommonSenderLocations;
  const mostCommonRecipientLocations = dashboardStats?.commonLocations?.mostCommonRecipientLocations;
  const topAssignedUsers = dashboardStats?.topAssignedUsers;
  const leastAssignedUsers = dashboardStats?.leastAssignedUsers;
  const usersWithLessAssignments = dashboardStats?.usersWithLessAssignments;

  const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF5733', '#C70039', '#900C3F', '#581845', '#32a852'];

  const topAssignedColumns = [
    {
      title: 'Name',
      dataIndex: '_id',
      key: 'name',
      render: (_id) => {
        if (_id && _id.firstname && _id.lastname) {
          return `${_id.firstname} ${_id.lastname}`;
        } else {
          return 'Unknown';
        }
      }
    },
    {
      title: 'Assignments',
      dataIndex: 'totalAssignments',
      key: 'totalAssignments'
    }
  ];

  const dailyReportColumns = [
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD')
    },
    {
      title: 'Total Amount',
      dataIndex: 'totalSales',
      key: 'totalSales',
      render: (totalSales) => `$ ${totalSales.toFixed(2)}`
    },
    {
      title: 'Total Expenses',
      dataIndex: 'totalExpenses',
      key: 'totalExpenses',
      render: (totalExpenses) => `$ ${totalExpenses.toFixed(2)}`
    },
    {
      title: 'Packages Received',
      dataIndex: 'packagesReceived',
      key: 'packagesReceived'
    },
    {
      title: 'Packages Delivered',
      dataIndex: 'packagesDelivered',
      key: 'packagesDelivered'
    }
  ];

  const usersWithLessAssignmentsColumns = [
    {
      title: 'Name',
      dataIndex: 'id',
      key: 'name',
      render: (id, record) => {
        return `${record.firstname} ${record.lastname}`;
      }
    },
    {
      title: 'Assignments',
      dataIndex: 'assignmentsCount',
      key: 'assignmentsCount'
    }
  ];

  return (
    <>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce
          title="Total Users"
          count={totalUsers}
          percentage={todayLoggedIn}
          extra={userAbsolutePercentageChange}
          extraText={userStatement}
          todayText="Today"
          isLoss={isDecrease}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce
          title="Today Packages"
          count={todayPackages}
          percentage={todayPackageChange}
          extra={todayPackageAbsolutePercentageChange}
          extraText={todayPackageStatement}
          todayText="% Today"
          isLoss={todayIsDecrease}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce
          title="Weekly Packages"
          count={weeklyPackages}
          percentage={weeklyPackageChange}
          extra={weeklyPackageAbsolutePercentageChange}
          extraText={weeklyPackageStatement}
          todayText="% This Week!"
          isLoss={weeklyIsDecrease}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <AnalyticEcommerce
          title="Monthly Packages"
          count={monthlyPackages}
          percentage={monthlyPackageChange}
          extra={monthlyPackageAbsolutePercentageChange}
          extraText={monthlyPackageStatement}
          todayText="% This Month!"
          isLoss={monthlyIsDecrease}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <CustomCard amount={totalSales} title={'Total Amount'} text={'You made today'} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <CustomCard amount={totalExpenses} title={'Total Expenses'} text={'You spent today'} />
      </Grid>

      <Container style={{ marginTop: '20px', marginBottom: '20px' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={6} lg={6}>
            {deliveryStatusData && (
              <PieChartComponent data={deliveryStatusData} dataKey="value" nameKey="name" title="Delivery Status" colors={colors} />
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={6} lg={6}>
            {mostCommonSenderLocations && (
              <PieChartComponent
                data={mostCommonSenderLocations}
                dataKey="count"
                nameKey="_id"
                title="Most Common Sender Locations"
                colors={colors}
              />
            )}
          </Grid>
        </Grid>
      </Container>
      <Container style={{ marginTop: '20px', marginBottom: '20px' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={6} lg={6}>
            {mostCommonRecipientLocations && (
              <PieChartComponent
                data={mostCommonRecipientLocations}
                dataKey="count"
                nameKey="_id"
                title="Most Common Recipient Locations"
                colors={colors}
              />
            )}
          </Grid>
          <Grid item xs={12} sm={6} md={6} lg={6} style={{ padding: '20px' }}>
            <Table
              dataSource={topAssignedUsers}
              columns={topAssignedColumns}
              pagination={{
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50', '100']
              }}
              title={() => 'Top Assigned Users'}
            />
          </Grid>
        </Grid>
      </Container>
      <Container style={{ marginTop: '20px', marginBottom: '20px' }}>
        {dailyReport.length > 0 && (
          <Grid item xs={12} style={{ padding: '20px' }}>
            <Table
              dataSource={dailyReport}
              columns={dailyReportColumns}
              pagination={{
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50', '100']
              }}
              title={() => 'Daily Report'}
            />
          </Grid>
        )}
      </Container>

      <Container style={{ marginTop: '20px', marginBottom: '20px' }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={6} lg={6} style={{ padding: '20px' }}>
            <Table
              dataSource={leastAssignedUsers}
              columns={topAssignedColumns}
              pagination={{
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50', '100']
              }}
              title={() => 'Least Assigned Users'}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6} lg={6} style={{ padding: '20px' }}>
            <Table
              dataSource={usersWithLessAssignments}
              columns={usersWithLessAssignmentsColumns}
              pagination={{
                showSizeChanger: true,
                pageSizeOptions: ['10', '20', '50', '100']
              }}
              title={() => 'Less Than 5 Assignments Last Week '}
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default AnalyticCard;
