import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space } from 'antd';
import ReceiptIcon from '@mui/icons-material/Receipt';
import TranscationDetails from './TransactionDetails';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';

export default function OrderTable({ searchTerm }) {
  const [transactions, setTransactions] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get('transactions');
        const sortedTransactions = response.data.sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });

        // Filter transactions based on search term
        const filteredTransactions = sortedTransactions.filter((transaction) => {
          const staffName = transaction.staffName.toLowerCase();
          const transactionItems = transaction.items.map((item) => item.name.toLowerCase()).join(', ');
          const transactionId = transaction._id.toString().slice(-5);
          const customerName = transaction.customerDetails.name.toLowerCase();
          const customerPhone = transaction.customerDetails.phone.toLowerCase();

          return (
            staffName.includes(searchTerm.toLowerCase()) ||
            transactionItems.includes(searchTerm.toLowerCase()) ||
            transactionId.includes(searchTerm.toLowerCase()) ||
            customerName.includes(searchTerm.toLowerCase()) ||
            customerPhone.includes(searchTerm.toLowerCase())
          );
        });

        setTransactions(filteredTransactions);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [searchTerm]);
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setTransactionDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  OrderTable.propTypes = {
    searchTerm: PropTypes.string.isRequired
  };

  const transactionColumns = [
    {
      title: '##',
      key: '##',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <ReceiptIcon style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showDrawer(record)} />
        </div>
      )
    },
    {
      title: 'Trans ID',
      dataIndex: '_id',
      key: '_id',
      render: (_id) => _id.toString().slice(-5)
    },
    {
      title: 'Items',
      dataIndex: 'items',
      key: 'items',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          {record?.map((item, index) => (
            <span key={index}>
              {item?.name}
              {index !== record?.length - 1 ? ', ' : ''}
            </span>
          ))}
        </div>
      )
    },
    {
      title: 'Payment Mode',
      dataIndex: 'paymentMode',
      key: 'paymentMode'
    },
    {
      title: 'Total Amount',
      dataIndex: 'items',
      key: 'items',
      render: (items) => `$${items.reduce((total, item) => total + item.totalPrice, 0).toFixed(2)}`
    },
    {
      title: 'Discount',
      dataIndex: 'discountAmount',
      key: 'discountAmount',
      render: (discountAmount) => `$${discountAmount.toFixed(2)}`
    },
    {
      title: 'Amount Tendered',
      dataIndex: 'amountTendered',
      key: 'amountTendered',
      render: (amountTendered) => `$${amountTendered.toFixed(2)}`
    },
    {
      title: 'Change',
      dataIndex: 'change',
      key: 'change',
      render: (change) => `$${parseFloat(change).toFixed(2)}`
    },
    {
      title: 'Staff Name',
      dataIndex: 'staffName',
      key: 'staffName'
    },
    {
      title: 'Cust Details',
      dataIndex: 'customerDetails',
      key: 'customerDetails',
      render: (customerDetails) => `${customerDetails.name} - ${customerDetails.phone}`
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status'
    },
    {
      title: 'Creation Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => {
        const dateTime = new Date(createdAt);
        return `${dateTime.toLocaleDateString()} ${dateTime.toLocaleTimeString()}`;
      }
    }
  ];

  return (
    <Box>
      <Drawer
        title="Transaction Receipt"
        width={600}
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
        <TranscationDetails transaction={transactionDetails} />
      </Drawer>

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
          columns={transactionColumns}
          dataSource={transactions}
          size="small"
          pagination={{
            pageSize: 10
          }}
        />
      </TableContainer>
    </Box>
  );
}
