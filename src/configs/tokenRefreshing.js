import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from 'configs/axiosConfig';
import { logout, updateAccessToken } from 'store/reducers/auth';

const TokenRefreshProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { refreshToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const refreshAccessToken = async () => {
      try {
        const response = await axiosInstance.post('/refresh-token', { refreshToken });
        const newToken = response.data.token;
        dispatch(updateAccessToken(newToken));
      } catch (error) {
        console.error('Token refresh failed:', error);
        dispatch(logout());
      }
    };

    const tokenRefreshInterval = setInterval(refreshAccessToken, 25 * 60 * 1000);

    return () => clearInterval(tokenRefreshInterval);
  }, [dispatch, refreshToken]);

  return children;
};

export default TokenRefreshProvider;
