import { Table } from 'antd';
import { Box, TableContainer } from '@mui/material';
import { useState } from 'react';
import { Button, Switch, Drawer, Space, Tooltip } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import PropTypes from 'prop-types';
import moment from 'moment';
import DeletePayment from './DeletePayment';
import EditPaymentForm from './EditPayment';

export default function PaymentTable({ payments, searchTerm, onDelete, onEdit }) {
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [open, setOpen] = useState(false);

  const showDrawer = (record) => {
    setOpen(true);
    setPaymentDetails(record);
  };

  const onClose = () => {
    setOpen(false);
  };

  const [openEdit, setOpenEdit] = useState(false);
  const [paymentDetailsEdit, setPaymentDetailsEdit] = useState(null);

  const showEditDrawer = (record) => {
    setOpenEdit(true);
    setPaymentDetailsEdit(record);
  };

  const onCloseEdit = () => {
    setOpenEdit(false);
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  const handleEdit = () => {
    onEdit();
    onCloseEdit();
  };

  const paymentColumns = [
    {
      title: 'Receipt Number',
      dataIndex: 'receiptNumber',
      key: 'receiptNumber'
    },
    {
      title: 'Student',
      dataIndex: 'student',
      key: 'student',
      render: (student) => `${student?.firstname} ${student?.lastname}`
    },
    {
      title: 'School',
      dataIndex: 'school',
      key: 'school',
      render: (school) => school?.name
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => `$${amount.toFixed(2)}`
    },
    {
      title: 'Payment Type',
      dataIndex: 'paymentType',
      key: 'paymentType'
    },
    {
      title: 'Payment Method',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod'
    },
    {
      title: 'Term',
      dataIndex: 'term',
      key: 'term'
    },
    {
      title: 'Academic Year',
      dataIndex: 'academicYear',
      key: 'academicYear'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status'
    },
    {
      title: 'Date',
      dataIndex: 'paymentDate',
      key: 'paymentDate',
      render: (date) => moment(date).format('YYYY-MM-DD HH:mm:ss')
    },
    {
      title: 'Action',
      key: 'action',
      render: (record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Tooltip title="Edit Payment">
            <Button
              type="primary"
              shape="circle"
              icon={<EditOutlined />}
              size="small"
              onClick={() => showEditDrawer(record)}
            />
          </Tooltip>
          <Tooltip title="Delete Payment">
            <Button
              type="primary"
              danger
              shape="circle"
              icon={<BsTrashFill />}
              size="small"
              onClick={() => showDrawer(record)}
            />
          </Tooltip>
        </div>
      )
    }
  ];

  const filteredPayments = payments.filter((payment) => {
    const searchString = searchTerm.toLowerCase();
    return (
      payment.receiptNumber.toLowerCase().includes(searchString) ||
      payment.student?.firstname.toLowerCase().includes(searchString) ||
      payment.student?.lastname.toLowerCase().includes(searchString) ||
      payment.school?.name.toLowerCase().includes(searchString) ||
      payment.paymentType.toLowerCase().includes(searchString) ||
      payment.paymentMethod.toLowerCase().includes(searchString)
    );
  });

  return (
    <Box>
      <TableContainer>
        <Table columns={paymentColumns} dataSource={filteredPayments} rowKey="_id" />
      </TableContainer>

      <Drawer
        title="Delete Payment"
        placement="right"
        onClose={onClose}
        open={open}
        width={500}
      >
        {paymentDetails && (
          <DeletePayment payment={paymentDetails} onDelete={handleDelete} onClose={onClose} />
        )}
      </Drawer>

      <Drawer
        title="Edit Payment"
        placement="right"
        onClose={onCloseEdit}
        open={openEdit}
        width={720}
      >
        {paymentDetailsEdit && (
          <EditPaymentForm payment={paymentDetailsEdit} onEdit={handleEdit} onClose={onCloseEdit} />
        )}
      </Drawer>
    </Box>
  );
}

PaymentTable.propTypes = {
  payments: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired
};
