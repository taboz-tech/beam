import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Watermark } from 'antd';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import moment from 'moment';

export default function PackageTable({ searchTerm }) {
  const [logs, setLogs] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/logs')
      .then((response) => {
        setLogs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const logColumn = [
    {
      title: 'User',
      dataIndex: 'user',
      key: 'user',
      render: (user) => `${user.firstname} ${user.lastname}`
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action'
    },
    {
      title: 'Details',
      dataIndex: 'details',
      key: 'details',
      render: (details) => (details.length > 40 ? `${details.substring(0, 50)}...` : details)
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status'
    },
    {
      title: 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      render: (timestamp) => moment(timestamp).format('YYYY-MM-DD HH:mm:ss')
    }
  ];

  // Filter logs based on searchTerm and sort by timestamp in descending order
  const filteredLogs = logs
    .filter((log) => {
      const userFullName = `${log.user.firstname} ${log.user.lastname}`.toLowerCase();
      const timestamp = moment(log.timestamp);

      const searchTermLowerCase = searchTerm.toLowerCase();

      // Check if the searchTerm matches user's firstname, lastname, action, details, or timestamp
      return (
        userFullName.includes(searchTermLowerCase) ||
        log.action.toLowerCase().includes(searchTermLowerCase) ||
        log.details.toLowerCase().includes(searchTermLowerCase) ||
        timestamp.format('YYYY-MM-DD HH:mm:ss').includes(searchTermLowerCase) ||
        timestamp.format('HH:mm').includes(searchTermLowerCase) ||
        timestamp.format('YYYY').includes(searchTermLowerCase)
      );
    })
    .sort((a, b) => moment(b.timestamp).valueOf() - moment(a.timestamp).valueOf());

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
            columns={logColumn}
            dataSource={filteredLogs.map((log) => ({ ...log, key: log._id }))}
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

PackageTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
