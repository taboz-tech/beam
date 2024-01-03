import React, { useEffect, useState } from 'react';
import { Grid, Typography } from '@mui/material';
import { Button, Spin } from 'antd';
import Swal from 'sweetalert2';
import axiosInstance from 'configs/axiosConfig';
import { useSelector } from 'react-redux';

const ReportEmail = () => {
  const [dashboardStats, setDashboardStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const username = useSelector((state) => state.auth.username);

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

  const lowStockItems = dashboardStats?.lowStockItems || 0;
  const lowStockItemsPercentage = ((lowStockItems / totalItemsInStock) * 100).toFixed(2);
  const lowStockPercentage = `Percentage ${lowStockItemsPercentage}%`;

  let todayItemsSoldPercentageChange;
  if (yesterdayItemsSold !== 0) {
    todayItemsSoldPercentageChange = (((todayItemsSold - yesterdayItemsSold) / yesterdayItemsSold) * 100).toFixed(2);
  } else {
    todayItemsSoldPercentageChange = todayItemsSold === 0 ? 0 : 100;
  }

  const isLossTodaySales = todayItemsSoldPercentageChange < 0;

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

  const isLossWeeklySales = weeklyItemsSoldPercentageChange < 0;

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

  const isLossMonthlySales = monthlyItemsSoldPercentageChange < 0;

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

  const sessionSuccess = () => {
    Swal.fire({
      title: 'Successful!',
      text: 'Email Sent Successfully!',
      icon: 'success'
    });
  };

  const sessionError = () => {
    Swal.fire({
      title: 'Error!',
      text: 'Oops something went wrong!',
      icon: 'error'
    });
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    const emailContent = `
    Dear ${process.env.REACT_APP_CLIENT_NAME} Director,

    I trust this message finds you well. I am pleased to present a comprehensive overview of our business performance based on the latest analytics. The following key metrics provide valuable insights into our operations:

    Today's Sales:
    - Items Sold: ${todayItemsSold}
    - Money Sold: ${todayMoneySold}
    - Sales Change: ${todayItemsSoldPercentageChange}% (compared to yesterday)

    Stock Overview Today:
    - Starting Stock: ${startingStock}
    - Ending Stock: ${totalItemsInStock}
    - Stock Turnover: ${stockTurnover}

    Yesterday's Performance:
    - Items Sold: ${yesterdayItemsSold}
    - Money Sold: ${yesterdayMoneySold}
    
    Low Stock Items:
    - Quantity: ${lowStockItems}
    - Low Stock Percentage: ${lowStockPercentage}
    
    Sales Trends:
    - Today's Sales Change: ${statement} ${todayItemsSoldPercentageChange}%
    - Weekly Sales Change: ${weekStatement} ${weeklyItemsSoldPercentageChange}%
    - Monthly Sales Change: ${monthStatement} ${monthlyItemsSoldPercentageChange}%

    Revenue Insights:
    - Today's Revenue Change: ${todayMoneyStatement} ${todayMoneySoldPercentage}%
    - Weekly Revenue Change: ${weeklyMoneyStatement} ${weeklyMoneySoldPercentage}%
    - Monthly Revenue Change: ${monthlyMoneyStatement} ${monthlyMoneySoldPercentage}%

    Your attention to these key indicators will provide valuable insights into our business's performance.

    Sincerely,

    ${username}
    
  `;

    try {
      const response = await axiosInstance.post('email/send', {
        service_id: process.env.REACT_APP_EMAIL_SERVICE_ID,
        template_id: process.env.REACT_APP_EMAIL_TEMPLATE_ID,
        user_id: process.env.REACT_APP_EMAIL_USER_ID,
        template_params: {
          message_content: emailContent
        }
      });

      console.log(response);
      sessionSuccess();
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      sessionError();
      setIsLoading(false);
    }
  };

  return (
    <>
      <Grid item xs={12} sx={{ mb: -2.25 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h5">Financial Report</Typography>

          <Button type="primary" ghost onClick={handleSubmit} disabled={isLoading}>
            Send Report
          </Button>

          {isLoading && (
            <div style={{ display: 'flex', marginRight: '60px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginLeft: '10px' }}>Email Sending</div>
              <Spin size="small" />
            </div>
          )}
        </div>
      </Grid>
    </>
  );
};

export default ReportEmail;
