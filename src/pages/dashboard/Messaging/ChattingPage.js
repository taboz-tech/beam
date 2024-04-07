import React from 'react';
import { useMediaQuery } from '@mui/material';
import ChattingPageMobile from './ChattingPageMobile';
import ChattingPageLarge from './ChattingPageLarge';

const ChattingPage = () => {
  const isMobile = useMediaQuery('(max-width:800px)');

  return <>{isMobile ? <ChattingPageMobile /> : <ChattingPageLarge />}</>;
};

export default ChattingPage;
