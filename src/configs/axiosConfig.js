import axios from 'axios';
import { updateAccessToken, logout } from '../store/reducers/auth';
import isTokenExpired from './tokenExp';
import { store } from 'store';

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const { auth } = store.getState();
    console.log(auth);
    const { token, refreshToken } = auth;

    // Check if the request is a login request
    const isLoginRequest = config.url.endsWith('/login') && config.method === 'post';

    if (token && !isLoginRequest) {
      config.headers.Authorization = token;

      // Check if the token is expired (implement your own logic)
      const isTokenExpiredValue = isTokenExpired(token);

      if (isTokenExpiredValue) {
        try {
          // Make a request to refresh the token using the refresh token
          const response = await axiosInstance.post('/refresh-token', { refreshToken });

          // Update the access token in the Redux state
          store.dispatch(updateAccessToken(response.data.accessToken));

          // Update the request header with the new token
          config.headers.Authorization = response.data.accessToken;
        } catch (error) {
          // Handle any errors during the token refresh process (e.g., logout the user)
          store.dispatch(logout());
        }
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
