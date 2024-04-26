import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { Watermark } from 'antd';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import PropTypes from 'prop-types';
import moment from 'moment';

export default function DailyReportTable({ filteredReports }) {
  const reportColumn = [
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

  return (
    <Box>
      <Watermark>
        <TableContainer
          sx={{
            width: '100%',
            overflowX: 'auto',
            position: 'relative',
            display: 'block',
            maxWidth: '100%',
            '& td, & th': { whiteSpace: 'nowrap' }
          }}
        >
          <Table
            columns={reportColumn}
            dataSource={filteredReports.map((report) => ({ ...report, key: report._id }))}
            size="small"
            pagination={{
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
          />

          <img
            style={{
              zIndex: 5,
              maxWidth: 100,
              display: 'block',
              margin: '0 auto'
            }}
            src={avatar1}
            alt="hotCourier"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

DailyReportTable.propTypes = {
  filteredReports: PropTypes.array.isRequired
};
