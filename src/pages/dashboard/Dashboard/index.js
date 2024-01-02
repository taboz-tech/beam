import { Grid, Typography, OutlinedInput, InputAdornment } from '@mui/material';
import OrdersTable from './OrdersTable';
import MainCard from 'components/MainCard';
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import avatar1 from 'assets/images/users/logo3.jpg';
import { Watermark } from 'antd';
import { useEffect, useState } from 'react';
import { SearchOutlined } from '@mui/icons-material';
import axiosInstance from 'configs/axiosConfig';

const DashboardDefault = () => {
  const [dashboardStats, setDashboardStats] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('analytics/dashboard');
        setDashboardStats(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const totalItemsInStock = dashboardStats?.totalItemsInStock || 0;
  const todaySales = dashboardStats?.todaySales || {};
  const todayItemsSold = todaySales.itemsSold || 0;
  const todayMoneySold = todaySales.moneySold || 0;
  const startingStock = totalItemsInStock + todayItemsSold;
  const stockPercentage = ((todayItemsSold / startingStock) * 100).toFixed(2);
  const stockTurnover = `Turnover ${stockPercentage}%`;

  const yesterdaySales = dashboardStats?.yesterdaySales || {};
  const yesterdayItemsSold = yesterdaySales?.itemsSold || 0;
  const yesterdayMoneySold = yesterdaySales?.moneySold || 0;
  const yesterdayStartingStock = startingStock + yesterdayItemsSold;
  const yesterdayStockPercentage = ((yesterdayItemsSold / yesterdayStartingStock) * 100).toFixed(2);
  const isLossItems = yesterdayStockPercentage > stockPercentage;

  const lowStockItems = dashboardStats?.lowStockItems || 0;
  const lowStockItemsPercentage = ((lowStockItems / totalItemsInStock) * 100).toFixed(2);
  const lowStockPercentage = `Percentage ${lowStockItemsPercentage}%`;
  const isLossLowStock = !(lowStockItems === 0);

  let todayItemsSoldPercentageChange;
  if (yesterdayItemsSold !== 0) {
    todayItemsSoldPercentageChange = (((todayItemsSold - yesterdayItemsSold) / yesterdayItemsSold) * 100).toFixed(2);
  } else {
    todayItemsSoldPercentageChange = todayItemsSold === 0 ? 0 : 100;
  }

  const todaySoldPercentage = Math.abs(todayItemsSoldPercentageChange);
  const isLossTodaySales = todayItemsSoldPercentageChange < 0;
  const todayItemsSoldPercentage = `Percentage ${todaySoldPercentage}%`;

  let statement;
  if (isLossTodaySales) {
    statement = 'Sales Increased By ';
  } else {
    statement = 'Sales Decreased By';
  }

  const weeklySales = dashboardStats?.weeklySales || {};
  const weeklyItemsSold = weeklySales.itemsSold || 0;
  const weeklyMoneySold = weeklySales.moneySold || 0;
  const prevWeekSales = dashboardStats?.prevWeekSales || {};
  const prevWeekItemsSold = prevWeekSales?.itemsSold || 0;
  const prevWeekMoneySold = prevWeekSales?.moneySold || 0;

  let weeklyItemsSoldPercentageChange;
  if (prevWeekItemsSold !== 0) {
    weeklyItemsSoldPercentageChange = (((weeklyItemsSold - prevWeekItemsSold) / prevWeekItemsSold) * 100).toFixed(2);
  } else {
    weeklyItemsSoldPercentageChange = weeklyItemsSold === 0 ? 0 : 100;
  }

  const weeklySoldPercentage = Math.abs(weeklyItemsSoldPercentageChange);
  const isLossWeeklySales = weeklyItemsSoldPercentageChange < 0;
  const weeklyItemsSoldPercentage = `Percentage ${weeklySoldPercentage}%`;

  let weekStatement;
  if (isLossWeeklySales) {
    weekStatement = 'Sales Decreased By';
  } else {
    weekStatement = 'Sales Increased By ';
  }

  const monthlySales = dashboardStats?.monthlySales || {};
  const monthlyItemsSold = monthlySales.itemsSold || 0;
  const monthlyMoneySold = monthlySales.moneySold || 0;
  const prevMonthSales = dashboardStats?.monthBeforePrevMonthSales || {};
  const prevMonthItemsSold = prevMonthSales?.itemsSold || 0;
  const prevMonthMoneySold = prevMonthSales?.moneySold || 0;

  let monthlyItemsSoldPercentageChange;
  if (prevMonthItemsSold !== 0) {
    monthlyItemsSoldPercentageChange = (((monthlyItemsSold - prevMonthItemsSold) / prevMonthItemsSold) * 100).toFixed(2);
  } else {
    monthlyItemsSoldPercentageChange = monthlyItemsSold === 0 ? 0 : 100;
  }

  const monthlySoldPercentage = Math.abs(monthlyItemsSoldPercentageChange);
  const isLossMonthlySales = monthlyItemsSoldPercentageChange < 0;
  const monthlyItemsSoldPercentage = `Percentage ${monthlySoldPercentage}%`;

  let monthStatement;
  if (isLossMonthlySales) {
    monthStatement = 'Sales Decreased By';
  } else {
    monthStatement = 'Sales Increased By ';
  }

  let todayMoneySoldPercentageChange;
  if (yesterdayMoneySold !== 0) {
    todayMoneySoldPercentageChange = (((todayMoneySold - yesterdayMoneySold) / yesterdayMoneySold) * 100).toFixed(2);
  } else {
    todayMoneySoldPercentageChange = todayMoneySold === 0 ? 0 : 100;
  }
  const todayMoneyPercentage = Math.abs(todayMoneySoldPercentageChange);
  const isLossTodayMoneySales = todayMoneySoldPercentageChange < 0;
  const todayMoneySoldPercentage = `Percentage ${todayMoneyPercentage}%`;
  let todayMoneyStatement;

  if (isLossTodayMoneySales) {
    todayMoneyStatement = 'Revenue Decreased By ';
  } else {
    todayMoneyStatement = 'Revenue Increased By';
  }

  let weeklyMoneySoldPercentageChange;
  if (prevWeekMoneySold !== 0) {
    weeklyMoneySoldPercentageChange = (((weeklyMoneySold - prevWeekMoneySold) / prevWeekMoneySold) * 100).toFixed(2);
  } else {
    weeklyMoneySoldPercentageChange = weeklyMoneySold === 0 ? 0 : 100;
  }

  const weeklyMoneyPercentage = Math.abs(weeklyMoneySoldPercentageChange);
  const isLossWeekMoneySales = weeklyMoneySoldPercentageChange < 0;
  const weeklyMoneySoldPercentage = `Percentage ${weeklyMoneyPercentage}%`;

  let weeklyMoneyStatement;
  if (isLossWeekMoneySales) {
    weeklyMoneyStatement = 'Revenue Decreased By ';
  } else {
    weeklyMoneyStatement = 'Revenue Increased By';
  }

  let monthlyMoneySoldPercentageChange;
  if (prevWeekMoneySold !== 0) {
    monthlyMoneySoldPercentageChange = (((monthlyMoneySold - prevMonthMoneySold) / prevMonthMoneySold) * 100).toFixed(2);
  } else {
    monthlyMoneySoldPercentageChange = monthlyMoneySold === 0 ? 0 : 100;
  }

  const monthlyMoneyPercentage = Math.abs(monthlyMoneySoldPercentageChange);
  const isLossMonthMoneySales = monthlyMoneySoldPercentageChange < 0;
  const monthlyMoneySoldPercentage = `Percentage ${monthlyMoneyPercentage}%`;

  let monthlyMoneyStatement;
  if (isLossMonthMoneySales) {
    monthlyMoneyStatement = 'Revenue Decreased By ';
  } else {
    monthlyMoneyStatement = 'Revenue Increased By';
  }

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <Watermark>
      <Grid container rowSpacing={4.5} columnSpacing={2.75}>
        <Grid item xs={12} sx={{ mb: -2.25 }}>
          <Typography variant="h5">Inventory Manager</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Total Items"
            count={totalItemsInStock}
            percentage={stockTurnover}
            extra={stockPercentage}
            extraText="Stock Turnover"
            todayText="% For Today"
            isLoss={isLossItems}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Low Items In Stock"
            count={lowStockItems}
            percentage={lowStockPercentage}
            extra={lowStockItemsPercentage}
            extraText="Low stock"
            todayText="% Of Total Stock"
            isLoss={isLossLowStock}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Today Sales"
            count={todayItemsSold}
            percentage={todayItemsSoldPercentage}
            extra={todaySoldPercentage}
            extraText={statement}
            todayText="% Today!"
            isLoss={isLossTodaySales}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Weekly Sales"
            count={weeklyItemsSold}
            percentage={weeklyItemsSoldPercentage}
            extra={weeklySoldPercentage}
            extraText={weekStatement}
            todayText="% This Week!"
            isLoss={isLossWeeklySales}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Monthly Sales"
            count={monthlyItemsSold}
            percentage={monthlyItemsSoldPercentage}
            extra={monthlySoldPercentage}
            extraText={monthStatement}
            todayText="% This Month!"
            isLoss={isLossMonthlySales}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Today Revenue"
            count={todayMoneySold}
            percentage={todayMoneySoldPercentage}
            extra={todayMoneyPercentage}
            extraText={todayMoneyStatement}
            todayText="% Today!"
            isLoss={isLossTodayMoneySales}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Weekly Revenue"
            count={weeklyMoneySold}
            percentage={weeklyMoneySoldPercentage}
            extra={weeklyMoneyPercentage}
            extraText={weeklyMoneyStatement}
            todayText="% This Week!"
            isLoss={isLossWeekMoneySales}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <AnalyticEcommerce
            title="Monthly Revenue"
            count={monthlyMoneySold}
            percentage={monthlyMoneySoldPercentage}
            extra={monthlyMoneyPercentage}
            extraText={monthlyMoneyStatement}
            todayText="% This Month!"
            isLoss={isLossMonthMoneySales}
          />
        </Grid>

        <Grid item md={8} sx={{ display: { sm: 'none', md: 'block', lg: 'none' } }} />

        <Grid item xs={12} md={12} lg={12}>
          <Grid container alignItems="center" justifyContent="space-between">
            <Grid item>
              <Typography variant="h5">Transactions</Typography>
            </Grid>
            <Grid item />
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
                placeholder="Search Transaction"
                value={searchTerm}
                onChange={handleSearch}
              />
            </Grid>
          </Grid>
          <MainCard sx={{ mt: 2 }} content={false}>
            <OrdersTable searchTerm={searchTerm} />
          </MainCard>
        </Grid>
      </Grid>

      <img
        style={{
          zIndex: 10,
          maxWidth: 400,
          display: 'block',
          margin: '0 auto'
        }}
        src={avatar1}
        alt="示例图片"
      />
    </Watermark>
  );
};

export default DashboardDefault;
