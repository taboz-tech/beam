import React, { useRef } from 'react';
import { Container, Typography, Grid, IconButton } from '@mui/material';
import { Print as PrintIcon } from '@mui/icons-material';
import PropTypes from 'prop-types';
import TransactionReceipt from './TransReceipt';
import { useReactToPrint } from 'react-to-print';

function TransactionDetails({ transaction }) {
  const receiptId = transaction._id.toString().slice(-5);
  const subTotal = transaction?.items?.reduce((acc, item) => acc + item?.totalPrice, 0);
  const readableDate = new Date(transaction.createdAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  });

  const componentRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => componentRef.current
  });

  return (
    <Container style={{ marginTop: '20px' }}>
      <Grid container justifyContent="center" alignItems="center" style={{ margin: '10px' }}>
        <Typography variant="h4">Transaction Receipt</Typography>
        <IconButton onClick={handlePrint}>
          <PrintIcon />
        </IconButton>
      </Grid>
      <div ref={componentRef}>
        <TransactionReceipt transaction={transaction} receiptId={receiptId} subTotal={subTotal} readableDate={readableDate} />
      </div>
    </Container>
  );
}

TransactionDetails.propTypes = {
  transaction: PropTypes.object
};

export default TransactionDetails;
