import React, { useState } from 'react';
import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { Button, Drawer, Space, Tooltip, Watermark, Tag } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import DeleteBudget from './DeleteBudget';
import EditBudgetForm from './EditBudget';
import avatar1 from 'assets/images/users/coatofarms.png';
import PropTypes from 'prop-types';
import moment from 'moment';

export default function BudgetTable({ budgets, searchTerm, onDelete, onEdit, loading }) {
  const [budgetDetails, setBudgetDetails] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [budgetDetailsEdit, setBudgetDetailsEdit] = useState(null);

  const showDeleteDrawer = (record) => {
    setOpenDelete(true);
    setBudgetDetails(record);
  };

  const onCloseDelete = () => {
    setOpenDelete(false);
  };

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setBudgetDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  // Fix: Make sure these handlers don't return Promises
  const handleDelete = () => {
    onDelete();
    onCloseDelete();
  };

  const handleEdit = () => {
    onEdit();
    onCloseEdit();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'orange';
      case 'approved':
        return 'blue';
      case 'disbursed':
        return 'green';
      case 'completed':
        return 'purple';
      default:
        return 'default';
    }
  };

  const budgetColumns = [
    {
      title: 'Fiscal Year',
      dataIndex: 'fiscalYear',
      key: 'fiscalYear'
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category'
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `$${amount.toLocaleString()}`
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true
    },
    {
      title: 'Date Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => moment(createdAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Date Updated',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (updatedAt) => moment(updatedAt).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Space size="middle">
            <Tooltip title="Delete Budget" color="grey">
              <BsTrashFill size={12} color="blue" style={{ cursor: 'pointer' }} onClick={() => showDeleteDrawer(record)} />
            </Tooltip>
            <Tooltip title="Edit Budget" color="grey">
              <EditOutlined style={{ color: 'blue', cursor: 'pointer' }} onClick={() => showEditDrawer(record)} />
            </Tooltip>
          </Space>
        </div>
      )
    }
  ];

  // Filter budgets based on searchTerm
  const filteredBudgets = budgets.filter(
    (budget) =>
      budget.fiscalYear.toLowerCase().includes(searchTerm.toLowerCase()) ||
      budget.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (budget.description && budget.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <Box>
      <Watermark>
        <Drawer
          title="Delete Budget Allocation"
          width={600}
          onClose={onCloseDelete}
          open={openDelete}
          extra={
            <Space>
              <Button onClick={onCloseDelete}>Cancel</Button>
              <Button type="primary" onClick={handleDelete}>
                OK
              </Button>
            </Space>
          }
        >
          {budgetDetails && <DeleteBudget budgetDetails={budgetDetails} onClose={handleDelete} />}
        </Drawer>

        <Drawer
          title="Edit Budget Allocation"
          width={600}
          onClose={onCloseEdit}
          open={openEdit}
          extra={
            <Space>
              <Button onClick={onCloseEdit}>Cancel</Button>
              <Button type="primary" onClick={handleEdit}>
                OK
              </Button>
            </Space>
          }
        >
          {budgetDetailsEdit && <EditBudgetForm budgetDetails={budgetDetailsEdit} onClose={handleEdit} />}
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
            columns={budgetColumns}
            dataSource={filteredBudgets.map((budget) => ({ ...budget, key: budget._id || budget.id }))}
            size="small"
            loading={loading}
            pagination={{
              showSizeChanger: true,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
            summary={(pageData) => {
              let totalAmount = 0;
              pageData.forEach(({ amount }) => {
                totalAmount += amount || 0;
              });

              return (
                <>
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0} colSpan={2}>
                      <strong>Total</strong>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={2}>
                      <strong>${totalAmount.toLocaleString()}</strong>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={3} colSpan={5}></Table.Summary.Cell>
                  </Table.Summary.Row>
                </>
              );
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
            alt="Beam"
          />
        </TableContainer>
      </Watermark>
    </Box>
  );
}

BudgetTable.propTypes = {
  budgets: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  loading: PropTypes.bool
};

BudgetTable.defaultProps = {
  loading: false
};
