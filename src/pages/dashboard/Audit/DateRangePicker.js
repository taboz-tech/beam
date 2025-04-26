import { Box } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const DateRangePicker = ({ dateRange, setDateRange }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <Box display="flex" gap={1}>
        <DatePicker
          label="From"
          value={dateRange.startDate}
          onChange={(date) => setDateRange({ ...dateRange, startDate: date })}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
              placeholder: 'Start date'
            }
          }}
        />
        <DatePicker
          label="To"
          value={dateRange.endDate}
          onChange={(date) => setDateRange({ ...dateRange, endDate: date })}
          minDate={dateRange.startDate || undefined}
          slotProps={{
            textField: {
              size: 'small',
              fullWidth: true,
              placeholder: 'End date'
            }
          }}
        />
      </Box>
    </LocalizationProvider>
  );
};

export default DateRangePicker;
