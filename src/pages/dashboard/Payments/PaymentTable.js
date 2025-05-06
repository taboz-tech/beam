import { Table } from 'antd';
import { useState } from 'react';
import { Button, Drawer, Tooltip, Modal } from 'antd';
import { EditOutlined, CheckCircleOutlined, FilePdfOutlined } from '@ant-design/icons';
import { BsTrashFill } from 'react-icons/bs';
import PropTypes from 'prop-types';
import moment from 'moment';
import DeletePayment from './DeletePayment';
import EditPaymentForm from './EditPayment';
import { message } from 'antd';
import axiosInstance from 'configs/axiosConfig';
import PaymentReceiptView from './PaymentReceiptView';
import { useSelector } from 'react-redux';

export default function PaymentTable({ payments, searchTerm, onDelete, onEdit }) {
  const [paymentDetails, setPaymentDetails] = useState(null);
  const [open, setOpen] = useState(false);
  const [approvalModalVisible, setApprovalModalVisible] = useState(false);
  const [selectedPaymentForApproval, setSelectedPaymentForApproval] = useState(null);

  // Get user roles from Redux store
  const userRoles = useSelector((state) => state.auth.role);

  // Check user permissions
  const isAdmin = userRoles.includes('admin');
  const isAuditor = userRoles.includes('auditor');
  const canEdit = isAdmin;
  const canDelete = isAdmin;
  const canApprove = isAdmin || isAuditor;
  const canViewReceipt = true; // Everyone can view receipts

  // New state for receipt drawer
  const [receiptDrawerOpen, setReceiptDrawerOpen] = useState(false);
  const [selectedPaymentForReceipt, setSelectedPaymentForReceipt] = useState(null);

  const showReceiptDrawer = (record) => {
    setReceiptDrawerOpen(true);
    setSelectedPaymentForReceipt(record);
  };

  const onReceiptDrawerClose = () => {
    setReceiptDrawerOpen(false);
  };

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

  const handlePaymentStatusChange = async (record, value) => {
    try {
      await axiosInstance.put(`/payments/receipt/${record.receiptNumber}`, {
        status: value
      });
      message.success('Payment status updated successfully');
      setApprovalModalVisible(false); // Close the modal
      onEdit(); // Refresh data
    } catch (error) {
      message.error(error.response?.data?.error || 'Failed to update payment status');
    }
  };

  const paymentColumns = [
    {
      title: 'Receipt Number',
      dataIndex: 'receiptNumber',
      key: 'receiptNumber',
      render: (text, record) => (
        <button
          onClick={() => showReceiptDrawer(record)}
          style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'blue', padding: 0 }}
          aria-label={`View details for receipt number ${text}`} // For screen readers
        >
          {text}
        </button>
      )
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
    // Conditionally add the Action column based on user roles
    ...(isAdmin || isAuditor
      ? [
          {
            title: 'Action',
            key: 'action',
            render: (record) => (
              <div style={{ display: 'flex', gap: '10px' }}>
                {canViewReceipt && (
                  <Tooltip title="View Receipt">
                    <Button
                      type="default"
                      shape="circle"
                      icon={<FilePdfOutlined />}
                      size="small"
                      onClick={() => showReceiptDrawer(record)}
                    />
                  </Tooltip>
                )}
                {canApprove && (
                  <Tooltip title="Approve Payment">
                    <Button
                      type="primary"
                      shape="circle"
                      icon={<CheckCircleOutlined />}
                      size="small"
                      onClick={() => {
                        setSelectedPaymentForApproval(record);
                        setApprovalModalVisible(true);
                      }}
                    />
                  </Tooltip>
                )}
                {canEdit && (
                  <Tooltip title="Edit Payment">
                    <Button type="primary" shape="circle" icon={<EditOutlined />} size="small" onClick={() => showEditDrawer(record)} />
                  </Tooltip>
                )}
                {canDelete && (
                  <Tooltip title="Delete Payment">
                    <Button type="primary" danger shape="circle" icon={<BsTrashFill />} size="small" onClick={() => showDrawer(record)} />
                  </Tooltip>
                )}
              </div>
            )
          }
        ]
      : [])
  ];

  const filteredPayments = payments.filter((payment) => {
    const searchString = searchTerm.toLowerCase();
    return (
      payment.receiptNumber?.toLowerCase().includes(searchString) ||
      payment.student?.firstname?.toLowerCase().includes(searchString) ||
      payment.student?.lastname?.toLowerCase().includes(searchString) ||
      payment.school?.name?.toLowerCase().includes(searchString) ||
      payment.paymentType?.toLowerCase().includes(searchString) ||
      payment.paymentMethod?.toLowerCase().includes(searchString)
    );
  });

  return (
    <div style={{ padding: 24 }}>
      <Table columns={paymentColumns} dataSource={filteredPayments} rowKey="_id" />

      {/* Receipt Drawer */}
      <Drawer
        title="Payment Receipt"
        placement="right"
        onClose={onReceiptDrawerClose}
        open={receiptDrawerOpen}
        width={720}
        destroyOnClose={true}
      >
        {selectedPaymentForReceipt && <PaymentReceiptView payment={selectedPaymentForReceipt} />}
      </Drawer>

      {/* Approval Modal */}
      <Modal
        title="Approve Payment"
        open={approvalModalVisible}
        onCancel={() => setApprovalModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setApprovalModalVisible(false)}>
            Cancel
          </Button>,
          <Button key="completed" type="primary" onClick={() => handlePaymentStatusChange(selectedPaymentForApproval, 'completed')}>
            Approve
          </Button>,
          <Button
            key="failed"
            style={{ backgroundColor: '#ff4d4f', color: 'white' }}
            onClick={() => handlePaymentStatusChange(selectedPaymentForApproval, 'failed')}
          >
            Reject
          </Button>
        ]}
      >
        {selectedPaymentForApproval && (
          <div>
            <p>Are you sure you want to approve/reject this payment?</p>
            <p>Receipt Number: {selectedPaymentForApproval.receiptNumber}</p>
            <p>Amount: ${selectedPaymentForApproval.amount.toFixed(2)}</p>
            <p>Student: {`${selectedPaymentForApproval.student?.firstname} ${selectedPaymentForApproval.student?.lastname}`}</p>
          </div>
        )}
      </Modal>

      {/* Delete Drawer - Only shown if user has permission */}
      {canDelete && (
        <Drawer title="Delete Payment" placement="right" onClose={onClose} open={open} width={500}>
          {paymentDetails && <DeletePayment payment={paymentDetails} onDelete={handleDelete} onClose={onClose} />}
        </Drawer>
      )}

      {/* Edit Drawer - Only shown if user has permission */}
      {canEdit && (
        <Drawer title="Edit Payment" placement="right" onClose={onCloseEdit} open={openEdit} width={720}>
          {paymentDetailsEdit && <EditPaymentForm payment={paymentDetailsEdit} onEdit={handleEdit} onClose={onCloseEdit} />}
        </Drawer>
      )}
    </div>
  );
}

PaymentTable.propTypes = {
  payments: PropTypes.array.isRequired,
  searchTerm: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired
};
