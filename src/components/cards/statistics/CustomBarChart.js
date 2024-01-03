import React from 'react';
import PropTypes from 'prop-types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Paper, Typography } from '@mui/material';

const CustomBarChart = ({ title, data, dataKey, fill, xAxisDataKey, yAxisLabel }) => {
  return (
    <Paper elevation={3} style={{ margin: 'auto', padding: '20px', width: '400px', height: '400px' }}>
      <Typography variant="h6" fontWeight="bold">
        {title}
      </Typography>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisDataKey} />
          <YAxis label={{ value: yAxisLabel, angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey={dataKey} fill={fill} />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
};

CustomBarChart.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.array.isRequired,
  dataKey: PropTypes.string.isRequired,
  fill: PropTypes.string.isRequired,
  xAxisDataKey: PropTypes.string.isRequired,
  yAxisLabel: PropTypes.string.isRequired
};

export default CustomBarChart;
