import React, { useRef } from 'react';
import { Button, Space, Typography, Divider } from 'antd';
import { PrinterOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';
import { useReactToPrint } from 'react-to-print';
import moment from 'moment';
import PaymentReceipt from './PaymentReceipt';

const { Title } = Typography;

function PaymentReceiptView({ payment }) {
  const componentRef = useRef();

  // Handle print functionality
  const handlePrint = useReactToPrint({
    content: () => componentRef.current
  });

  // Format date
  const readableDate = moment(payment.paymentDate).format('MMM DD, YYYY HH:mm:ss');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4}>Receipt #{payment.receiptNumber}</Title>
        <Space>
          <Button icon={<PrinterOutlined />} onClick={handlePrint}>
            Print
          </Button>
        </Space>
      </div>
      <Divider />
      <div ref={componentRef} style={{ padding: '20px' }}>
        <PaymentReceipt payment={payment} receiptNumber={payment.receiptNumber} readableDate={readableDate} />
      </div>
    </div>
  );
}

PaymentReceiptView.propTypes = {
  payment: PropTypes.object.isRequired
};

export default PaymentReceiptView;
