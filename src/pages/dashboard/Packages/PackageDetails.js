import React from 'react';
import PropTypes from 'prop-types';
import { Grid, Typography, Button, Box } from '@mui/material';
import moment from 'moment';
import avatar1 from 'assets/images/users/hotCourierLogo.jpg';

function UpdatePackage({ packageDetails, onClose }) {
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
        <Box border={1} borderColor="primary.main" borderRadius={4} p={2} width="100%">
          <Typography variant="h6" style={{ fontWeight: 'bold', fontSize: '1.2rem', paddingBottom: '10px' }}>
            Sender Details
          </Typography>
          <Typography variant="body1">
            <strong>Name:</strong> {packageDetails?.senderName}
          </Typography>
          <Typography variant="body1">
            <strong>Phone:</strong> {packageDetails?.senderPhone}
          </Typography>
          <Typography variant="body1">
            <strong>Address:</strong> {packageDetails?.senderAddress}
          </Typography>
          <Typography variant="body1">
            <strong>Location:</strong> {packageDetails?.senderLocation}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
        <Box border={1} borderColor="primary.main" borderRadius={4} p={2} width="100%">
          <Typography variant="h6" style={{ fontWeight: 'bold', fontSize: '1.2rem', paddingBottom: '10px' }}>
            Recipient Details
          </Typography>
          <Typography variant="body1">
            <strong>Name:</strong> {packageDetails?.recipientName}
          </Typography>
          <Typography variant="body1">
            <strong>Phone:</strong> {packageDetails?.recipientPhone}
          </Typography>
          <Typography variant="body1">
            <strong>Address:</strong> {packageDetails?.recipientAddress}
          </Typography>
          <Typography variant="body1">
            <strong>Location:</strong> {packageDetails?.recipientLocation}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
        <Box border={1} borderColor="primary.main" borderRadius={4} p={2} width="100%">
          <Typography variant="h6" style={{ fontWeight: 'bold', fontSize: '1.2rem', paddingBottom: '10px' }}>
            Package Details
          </Typography>
          <Typography variant="body1">
            <strong>Ref:</strong> {packageDetails?.ref}
          </Typography>
          <Typography variant="body1">
            <strong>Description:</strong> {packageDetails?.packageDescription}
          </Typography>
          <Typography variant="body1">
            <strong>Notes:</strong> {packageDetails?.additionalNotes}
          </Typography>
          <Typography variant="body1">
            <strong>Weight:</strong> {packageDetails?.weight}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12} sm={6} md={6} lg={6} xl={6}>
        <Box border={1} borderColor="primary.main" borderRadius={4} p={2} width="100%">
          <Typography variant="h6" style={{ fontWeight: 'bold', fontSize: '1.2rem', paddingBottom: '10px' }}>
            Delivery Details
          </Typography>
          <Typography variant="body1">
            <strong>Delivery Status:</strong> {packageDetails?.deliveryStatus}
          </Typography>
          <Typography variant="body1">
            <strong>Delivery Date:</strong> {moment(packageDetails?.deliveryDate).format('MMMM DD, YYYY')}
          </Typography>
          <Typography variant="body1">
            <strong>Delivered By:</strong> {packageDetails?.deliveryPerson}
          </Typography>
        </Box>
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" color="primary" onClick={onClose} fullWidth>
          Close
        </Button>
      </Grid>
      <img
        style={{
          zIndex: 5,
          maxWidth: 100,
          display: 'block',
          margin: '0 auto'
        }}
        src={avatar1}
        alt="hotCourier"
      />
    </Grid>
  );
}

UpdatePackage.propTypes = {
  packageDetails: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired
};

export default UpdatePackage;
