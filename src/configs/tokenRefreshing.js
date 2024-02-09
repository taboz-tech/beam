import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axiosInstance from 'configs/axiosConfig';
import { logout, updateAccessToken } from 'store/reducers/auth';
import { useSocket } from './socket';

const TokenRefreshProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { refreshToken } = useSelector((state) => state.auth);
  const socket = useSocket();

  useEffect(() => {
    const refreshAccessToken = async () => {
      try {
        const response = await axiosInstance.post('/refresh-token', { refreshToken });
        const newToken = response.data.token;
        dispatch(updateAccessToken(newToken));

        // If socket exists, attempt to reconnect after token refresh
        if (socket) {
          // Disconnect the existing socket connection
          socket.disconnect();
          // Reconnect the socket with the new token
          socket.auth.token = newToken;
          socket.connect();
        }
      } catch (error) {
        console.error('Token refresh failed:', error);
        dispatch(logout());
      }
    };

    const tokenRefreshInterval = setInterval(refreshAccessToken, 25 * 60 * 1000);

    return () => clearInterval(tokenRefreshInterval);
  }, [dispatch, refreshToken, socket]);

  return children;
};

export default TokenRefreshProvider;
