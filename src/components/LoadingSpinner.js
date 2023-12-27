import React from 'react';
import { css } from '@emotion/react';
import { ClipLoader } from 'react-spinners';

const override = css`
  display: block;
  margin: 0 auto;
`;

const LoadingSpinner = () => {
  return (
    <div
      className="sweet-loading"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}
    >
      <ClipLoader css={override} size={50} color={'#ff4500'} loading={true} />
    </div>
  );
};

export default LoadingSpinner;
