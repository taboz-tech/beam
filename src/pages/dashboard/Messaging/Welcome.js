import React from 'react';
import { Grid, Typography } from '@mui/material';
import { Person } from '../../../../node_modules/@mui/icons-material/index';

const WelcomeMessage = () => {
  return (
    <Grid container direction="column" justifyContent="center" alignItems="center" height="100%">
      <Grid item>
        <Person fontSize="large" color="#888" /> {/* Add the SmileyHappy icon */}
      </Grid>
      <Grid item>
        <Typography variant="h4" align="center">
          Welcome!
        </Typography>
        <Typography variant="h6" align="center">
          Select a chat to start chatting.
        </Typography>
      </Grid>
    </Grid>
  );
};

export default WelcomeMessage;
