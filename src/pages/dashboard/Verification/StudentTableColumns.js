import React from 'react';
import { Button, Tag } from 'antd';

const StudentTableColumns = ({ onVerify }) => [
  {
    title: 'Name',
    render: (record) => `${record.firstname} ${record.lastname}`
  },
  {
    title: 'School',
    render: (record) => record.school?.name || 'N/A'
  },
  {
    title: 'Verification Status',
    render: (record) => <Tag color={record.isVerified ? 'green' : 'volcano'}>{record.isVerified ? 'Verified' : 'Pending Verification'}</Tag>
  },
  {
    title: 'Action',
    render: (record) => (
      <Button type="primary" disabled={record.isVerified} onClick={() => onVerify(record)}>
        Verify Student
      </Button>
    )
  }
];

export default StudentTableColumns;
