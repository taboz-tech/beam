import React, { useState } from 'react';
import { Modal, Descriptions, message } from 'antd';
import { verifyStudent } from './studentService';

const StudentVerificationModal = ({ visible, student, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  const handleVerification = async () => {
    if (!student) return;

    try {
      setLoading(true);
      await verifyStudent(student._id);
      message.success('Student verified successfully');
      onSuccess();
      onClose();
    } catch (error) {
      message.error('Verification failed');
    } finally {
      setLoading(false);
    }
  };

  if (!student) return null;

  return (
    <Modal
      title="Verify Student Details"
      visible={visible}
      onCancel={onClose}
      onOk={handleVerification}
      confirmLoading={loading}
      okText="Confirm Verification"
      cancelText="Cancel"
    >
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="First Name">{student.firstname}</Descriptions.Item>
        <Descriptions.Item label="Last Name">{student.lastname}</Descriptions.Item>
        <Descriptions.Item label="School">{student.school?.name || 'N/A'}</Descriptions.Item>
        <Descriptions.Item label="Email">{student.email || 'N/A'}</Descriptions.Item>
        {student.phoneNumber && <Descriptions.Item label="Phone Number">{student.phoneNumber}</Descriptions.Item>}
      </Descriptions>
      <div className="mt-4 text-red-600 font-semibold">Are you sure you want to verify these student details?</div>
    </Modal>
  );
};

export default StudentVerificationModal;
