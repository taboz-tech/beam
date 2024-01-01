import React from 'react';
import { Paper, Typography, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Divider } from '@mui/material';
import PropTypes from 'prop-types';
import Logo from 'assets/images/users/logo3.jpg';

function TransactionReceipt({ transaction, receiptId, subTotal, readableDate }) {
  return (
    <Paper style={{ width: '100%', padding: '20px' }}>
      <Grid container justifyContent="center" alignItems="center" style={{ marginBottom: '20px' }}>
        <img src={Logo} alt="Logo" style={{ width: '50px', height: '50px' }} />
      </Grid>
      <Typography
        variant="body1"
        style={{
          marginTop: '5px',
          textAlign: 'center',
          fontWeight: 'bold'
        }}
      >
        {process.env.REACT_APP_CLIENT_NAME}
      </Typography>
      <Grid container alignItems="center" style={{ marginTop: '3px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Address:
        </Typography>
        <Typography variant="body1">{process.env.REACT_APP_CLIENT_ADDRESS}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '3px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Contact:
        </Typography>
        <Typography variant="body1">{process.env.REACT_APP_CLIENT_CONTACTS}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '3px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Email:
        </Typography>
        <Typography variant="body1">{process.env.REACT_APP_CLIENT_EMAIL_ADDRESS}</Typography>
      </Grid>

      <Grid container justifyContent="flex-end" alignItems="center" style={{ margin: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', color: 'red', marginRight: '5px' }}>
          Receipt ID:
        </Typography>
        <Typography variant="body1" style={{ color: 'red' }}>
          {receiptId}
        </Typography>
      </Grid>

      <Divider style={{ margin: '5px' }} />

      {transaction.customerDetails.name && (
        <Grid container justifyContent="flex-start" alignItems="center" style={{ marginTop: '3px', marginLeft: '100px' }}>
          <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
            Customer Name:
          </Typography>
          <Typography variant="body1">{transaction.customerDetails.name}</Typography>
        </Grid>
      )}
      {transaction.customerDetails.phone && (
        <Grid container justifyContent="flex-start" alignItems="center" style={{ marginTop: '3px', marginLeft: '100px' }}>
          <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
            Customer Phone:
          </Typography>
          <Typography variant="body1">{transaction.customerDetails.phone}</Typography>
        </Grid>
      )}

      {transaction.customerDetails.email && (
        <Grid container justifyContent="flex-start" alignItems="center" style={{ marginTop: '3px', marginLeft: '100px' }}>
          <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
            Customer Email:
          </Typography>
          <Typography variant="body1">{transaction.customerDetails.email}</Typography>
        </Grid>
      )}

      {transaction.customerDetails.name || transaction.customerDetails.phone || transaction.customerDetails.email ? (
        <Divider style={{ margin: '5px' }} />
      ) : null}

      <Grid container alignItems="center" style={{ marginTop: '3px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Date:
        </Typography>
        <Typography variant="body1">{readableDate}</Typography>
      </Grid>

      <Divider style={{ margin: '5px' }} />

      <TableContainer style={{ margin: '5px' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Item</TableCell>
              <TableCell>Quantity</TableCell>
              <TableCell>Unit Price</TableCell>
              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transaction?.items?.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item?.name}</TableCell>
                <TableCell>{item?.quantity}</TableCell>
                <TableCell>${item?.unitPrice}</TableCell>
                <TableCell>${item?.totalPrice}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Grid container alignItems="center" style={{ marginTop: '5px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Payment Mode:
        </Typography>
        <Typography variant="body1">{transaction?.paymentMode}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Total:
        </Typography>
        <Typography variant="body1">${subTotal}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Discount Amount:
        </Typography>
        <Typography variant="body1">${transaction?.discountAmount}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Change:
        </Typography>
        <Typography variant="body1">${transaction?.change.toFixed(2)}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Staff Name:
        </Typography>
        <Typography variant="body1">{transaction?.staffName}</Typography>
      </Grid>
    </Paper>
  );
}
TransactionReceipt.propTypes = {
  transaction: PropTypes.object,
  receiptId: PropTypes.string,
  subTotal: PropTypes.number,
  readableDate: PropTypes.string
};

export default TransactionReceipt;
