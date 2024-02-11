import React, { useState, useEffect } from 'react';
import { Box, FormControl, InputAdornment, OutlinedInput, List, ListItem, ListItemText } from '@mui/material';
import { SearchOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import MainRoutes from '../../../../routes/MainRoutes';

const Search = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [matchingRoutes, setMatchingRoutes] = useState([]);

  const handleSearch = (event) => {
    const inputValue = event.target.value.toLowerCase();

    // Filter routes based on the input value
    const filteredRoutes = MainRoutes.children.filter((route) => route.path.toLowerCase().includes(inputValue));

    setMatchingRoutes(filteredRoutes);
    setSearchTerm(inputValue);
  };

  const handleRouteClick = (routePath) => {
    navigate(routePath);
    setMatchingRoutes([]);
    setSearchTerm('');
  };

  useEffect(() => {
    const handleFocusLost = () => {
      setMatchingRoutes([]);
      setSearchTerm('');
    };

    // Add event listener for focus lost
    document.addEventListener('click', handleFocusLost);

    // Clean up the event listener
    return () => {
      document.removeEventListener('click', handleFocusLost);
    };
  }, []);

  return (
    <Box sx={{ width: '100%', ml: { xs: 0, md: 1 } }}>
      <FormControl sx={{ width: { xs: '100%', md: 224 } }}>
        <OutlinedInput
          size="small"
          id="header-search"
          startAdornment={
            <InputAdornment position="start" sx={{ mr: -0.5 }}>
              <SearchOutlined />
            </InputAdornment>
          }
          aria-describedby="header-search-text"
          inputProps={{
            'aria-label': 'weight'
          }}
          placeholder="Ctrl + K"
          value={searchTerm}
          onChange={handleSearch}
        />
      </FormControl>

      {matchingRoutes.length > 0 && (
        <List>
          {matchingRoutes.map((route) => (
            <ListItem key={route.path} button onClick={() => handleRouteClick(route.path)}>
              <ListItemText primary={route.path} />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default Search;
