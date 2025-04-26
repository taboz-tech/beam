import React from 'react';
import { Paper, Typography, Grid, Table, TableBody, TableCell, TableContainer, TableRow, Divider } from '@mui/material';
import PropTypes from 'prop-types';
import Logo from 'assets/images/users/coatofarms.png'; // Update to your school logo

function PaymentReceipt({ payment, receiptNumber, readableDate }) {
  const studentName = payment?.student ? `${payment.student.firstname} ${payment.student.lastname}` : 'N/A';
  const schoolName = payment?.school?.name || 'N/A';

  return (
    <Paper style={{ width: '100%', padding: '20px' }}>
      <Grid container justifyContent="center" alignItems="center" style={{ marginBottom: '20px' }}>
        <img src={Logo} alt="Logo" style={{ width: '80px', height: '80px' }} />
      </Grid>
      <Typography
        variant="body1"
        style={{
          marginTop: '5px',
          textAlign: 'center',
          fontWeight: 'bold'
        }}
      >
        {process.env.REACT_APP_CLIENT_NAME || 'Financial Management Information System'}
      </Typography>

      <Grid container justifyContent="flex-end" alignItems="center" style={{ margin: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', color: 'red', marginRight: '5px' }}>
          Receipt Number:
        </Typography>
        <Typography variant="body1" style={{ color: 'red' }}>
          {receiptNumber}
        </Typography>
      </Grid>

      <Divider style={{ margin: '5px' }} />

      <Grid container alignItems="center" style={{ marginTop: '3px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Date:
        </Typography>
        <Typography variant="body1">{readableDate}</Typography>
      </Grid>

      <Divider style={{ margin: '5px' }} />

      <TableContainer style={{ margin: '5px' }}>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                  Student Name:
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1">{studentName}</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                  School:
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1">{schoolName}</Typography>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                  Term:
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1">{payment.term || 'N/A'}</Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1" style={{ fontWeight: 'bold' }}>
                  Academic Year:
                </Typography>
              </TableCell>
              <TableCell>
                <Typography variant="body1">{payment.academicYear || 'N/A'}</Typography>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Grid container alignItems="center" style={{ marginTop: '5px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Payment Method:
        </Typography>
        <Typography variant="body1">{payment.paymentMethod}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Payment Type:
        </Typography>
        <Typography variant="body1">{payment.paymentType}</Typography>
      </Grid>

      <Grid container alignItems="center" style={{ marginTop: '2px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Amount:
        </Typography>
        <Typography variant="body1">$ {payment.amount.toFixed(2)}</Typography>
      </Grid>

      {payment.discount && (
        <Grid container alignItems="center" style={{ marginTop: '2px' }}>
          <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
            Discount:
          </Typography>
          <Typography variant="body1">$ {payment.discount.toFixed(2)}</Typography>
        </Grid>
      )}

      {payment.balance !== undefined && (
        <Grid container alignItems="center" style={{ marginTop: '2px' }}>
          <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
            Balance:
          </Typography>
          <Typography variant="body1">$ {payment.balance.toFixed(2)}</Typography>
        </Grid>
      )}

      <Grid container alignItems="center" style={{ marginTop: '2px', marginBottom: '30px' }}>
        <Typography variant="body1" style={{ fontWeight: 'bold', marginRight: '5px' }}>
          Status:
        </Typography>
        <Typography
          variant="body1"
          style={{
            color: payment.status === 'completed' ? 'green' : payment.status === 'pending' ? 'orange' : 'red'
          }}
        >
          {payment.status.toUpperCase()}
        </Typography>
      </Grid>

      <Divider style={{ margin: '20px 0' }} />

      <Grid container justifyContent="center" alignItems="center">
        <Typography variant="body2" style={{ fontStyle: 'italic' }}>
          Thank you for your payment. This receipt is computer generated and does not require a signature.
        </Typography>
      </Grid>
    </Paper>
  );
}

PaymentReceipt.propTypes = {
  payment: PropTypes.object.isRequired,
  receiptNumber: PropTypes.string.isRequired,
  readableDate: PropTypes.string.isRequired
};

export default PaymentReceipt;
