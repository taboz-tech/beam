import React from 'react';
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from 'recharts';
import { Paper, Typography } from '@mui/material';
import PropTypes from 'prop-types';

const PieChartComponent = ({ data, dataKey, nameKey, colors, title }) => {
  return (
    <Paper elevation={3} style={{ margin: 'auto', padding: '20px', width: '400px', height: '400px' }}>
      <Typography variant="h6" fontWeight="bold">
        {title}
      </Typography>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart style={{ margin: 'auto' }}>
          <Pie data={data} dataKey={dataKey} nameKey={nameKey} cx="50%" cy="50%" outerRadius={120} fill="#8884d8" label>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
};

PieChartComponent.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  dataKey: PropTypes.string.isRequired,
  nameKey: PropTypes.string.isRequired,
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  title: PropTypes.string.isRequired
};

export default PieChartComponent;
