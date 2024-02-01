import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState, useEffect } from 'react';
import { Button, Drawer, Space, Tooltip, Watermark } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import avatar1 from 'assets/images/users/logo3.jpg';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import DeleteExpense from './DeleteExpense';
import UpdateExpense from './UpdateExpense';
import { useSelector } from 'react-redux';

export default function ExpenseTable({ searchTerm }) {
  const roles = useSelector((state) => state.auth.role);
  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [expenseDetails, setExpenseDetails] = useState(null);
  const [openDeleteDrawer, setOpenDeleteDrawer] = useState(false);
  const showDeleteDrawer = (record) => {
    setOpenDeleteDrawer(true);
    setExpenseDetails(record);
  };
  const closeDeleteDrawer = () => {
    setOpenDeleteDrawer(false);
  };

  const [openUpdateDrawer, setOpenUpdateDrawer] = useState(false);
  const showUpdateDrawer = (record) => {
    setOpenUpdateDrawer(true);
    setExpenseDetails(record);
  };
  const closeUpdateDrawer = () => {
    setOpenUpdateDrawer(false);
  };

  const isAdmin = roles.includes('admin');

  const expenseColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category'
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount'
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Space size="middle">
            {isAdmin && (
              <Tooltip title="Delete Expense" color="grey">
                <BsTrashFill size={12} color="#69a3de" style={{ cursor: 'pointer' }} onClick={() => showDeleteDrawer(record)} />
              </Tooltip>
            )}
            <Tooltip title="Edit Expense" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showUpdateDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter expenses based on searchTerm
  const filteredExpenses = expenses.filter(
    (expense) =>
      expense.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteExpense = () => {
    // Fetch updated expenses and set them to state
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
        closeDeleteDrawer();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleEditExpense = () => {
    // Fetch updated items and set them to state
    axiosInstance
      .get('/expenses')
      .then((response) => {
        setExpenses(response.data);
        closeUpdateDrawer();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Expense"
          width={600}
          onClose={closeDeleteDrawer}
          open={openDeleteDrawer}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <DeleteExpense expenseDetails={expenseDetails} onClose={handleDeleteExpense} />
        </Drawer>

        <Drawer
          title="Edit Expense"
          width={600}
          onClose={closeUpdateDrawer}
          open={openUpdateDrawer}
          extra={
            <Space>
              <Button>Cancel</Button>
              <Button type="primary">OK</Button>
            </Space>
          }
        >
          <UpdateExpense expenseDetails={expenseDetails} onClose={handleEditExpense} />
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
            columns={expenseColumns}
            dataSource={filteredExpenses.map((expense) => ({ ...expense, key: expense._id }))}
            size="small"
            pagination={{
              pageSize: 10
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
            alt="示例图片"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

ExpenseTable.propTypes = {
  searchTerm: PropTypes.string.isRequired
};
