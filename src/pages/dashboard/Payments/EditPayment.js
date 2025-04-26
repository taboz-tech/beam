import React, { useEffect, useState } from 'react';
import { Button, Form, Input, Select, Typography, Row, Col, InputNumber, Space } from 'antd';
import axiosInstance from 'configs/axiosConfig';
import PropTypes from 'prop-types';
import Swal from 'sweetalert2';

const { TextArea } = Input;
const { Title } = Typography;

function EditPayment({ payment: initialPayment, onEdit, onClose }) {
  const [form] = Form.useForm();
  const [schools, setSchools] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [schoolsRes, studentsRes] = await Promise.all([axiosInstance.get('/schools'), axiosInstance.get('/students')]);
        setSchools(schoolsRes.data);
        setStudents(studentsRes.data);

        // Initialize form with correct data
        form.setFieldsValue({
          student: initialPayment.student._id,
          school: initialPayment.school._id,
          amount: initialPayment.amount,
          paymentType: initialPayment.paymentType,
          paymentMethod: initialPayment.paymentMethod,
          term: initialPayment.term,
          academicYear: initialPayment.academicYear,
          receiptNumber: initialPayment.receiptNumber,
          status: initialPayment.status,
          notes: initialPayment.notes || ''
        });
      } catch (error) {
        message.error('Failed to fetch data');
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [initialPayment, form]);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      // Send update request to the backend
      const response = await axiosInstance.put(`/payments/receipt/${initialPayment.receiptNumber}`, values);

      if (response.status === 200) {
        Swal.fire({
          title: 'Successful!',
          text: 'Payment updated successfully!',
          icon: 'success'
        });
        onEdit();
        onClose();
      }
    } catch (error) {
      console.error('Update error:', error);
      Swal.fire({
        title: 'Error!',
        text: error.response?.data?.error || 'Failed to update payment',
        icon: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Title level={4}>Edit Payment</Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          student: '',
          school: '',
          amount: 0,
          paymentType: '',
          paymentMethod: '',
          term: '',
          academicYear: '',
          receiptNumber: '',
          status: 'pending',
          notes: ''
        }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="student" label="Student" rules={[{ required: true, message: 'Please select a student' }]}>
              <Select placeholder="Select student">
                {students.map((student) => (
                  <Select.Option key={student._id} value={student._id}>
                    {`${student.firstname} ${student.lastname}`}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="school" label="School" rules={[{ required: true, message: 'Please select a school' }]}>
              <Select placeholder="Select school">
                {schools.map((school) => (
                  <Select.Option key={school._id} value={school._id}>
                    {school.name}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              name="amount"
              label="Amount"
              rules={[
                { required: true, message: 'Please enter the amount' },
                { type: 'number', min: 0, message: 'Amount must be greater than or equal to 0' }
              ]}
            >
              <InputNumber
                style={{ width: '100%' }}
                formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value.replace(/\$\s?|(,*)/g, '')}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="paymentType" label="Payment Type" rules={[{ required: true, message: 'Please select payment type' }]}>
              <Select placeholder="Select payment type">
                <Select.Option value="Tuition">Tuition</Select.Option>
                <Select.Option value="Exam Fees">Exam Fees</Select.Option>
                <Select.Option value="Sports Fees">Sports Fees</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="paymentMethod" label="Payment Method" rules={[{ required: true, message: 'Please select payment method' }]}>
              <Select placeholder="Select payment method">
                <Select.Option value="cash">Cash</Select.Option>
                <Select.Option value="bank_transfer">Bank Transfer</Select.Option>
                <Select.Option value="mobile_money">Mobile Money</Select.Option>
                <Select.Option value="cheque">Cheque</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="term" label="Term" rules={[{ required: true, message: 'Please enter the term' }]}>
              <Input placeholder="Term" />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="academicYear" label="Academic Year" rules={[{ required: true, message: 'Please enter the academic year' }]}>
              <Input placeholder="Academic Year" />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="receiptNumber" label="Receipt Number" rules={[{ required: true, message: 'Please enter the receipt number' }]}>
              <Input placeholder="Receipt Number" disabled />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item name="status" label="Status" rules={[{ required: true, message: 'Please select the status' }]}>
              <Select placeholder="Select status">
                <Select.Option value="pending">Pending</Select.Option>
                <Select.Option value="completed">Completed</Select.Option>
                <Select.Option value="failed">Failed</Select.Option>
                <Select.Option value="refunded">Refunded</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name="notes" label="Notes">
              <TextArea rows={4} placeholder="Notes" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              Update Payment
            </Button>
            <Button onClick={onClose}>Cancel</Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
}

EditPayment.propTypes = {
  payment: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

export default EditPayment;
