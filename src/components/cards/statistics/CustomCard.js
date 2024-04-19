import { Box, Chip, Grid, Stack, Typography } from '@mui/material';
import MainCard from 'components/MainCard';
import { AttachMoney } from '@mui/icons-material';
import PropTypes from 'prop-types';

const CustomCard = ({ title, amount, text }) => (
  <MainCard contentSX={{ p: 2.1 }}>
    <Stack spacing={0.5}>
      <Typography variant="h6" color="textSecondary">
        {title}
      </Typography>
      <Grid container alignItems="center">
        <Grid item>
          <Typography variant="h4" color="inherit">
            {amount}
          </Typography>
        </Grid>

        <Grid item>
          <Chip
            variant="combined"
            color="primary"
            icon={
              <>
                <AttachMoney style={{ Size: '0.75rem', color: 'inherit' }} />
              </>
            }
            sx={{ ml: 1.25, pl: 1 }}
            size="small"
          />
        </Grid>
      </Grid>
    </Stack>
    <Box sx={{ pt: 2.25 }}>
      <Typography variant="caption" color="textSecondary">
        {text}
      </Typography>
    </Box>
  </MainCard>
);

CustomCard.propTypes = {
  title: PropTypes.string,
  amount: PropTypes.number,
  text: PropTypes.string
};

export default CustomCard;
