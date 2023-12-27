import axios from 'axios';
import { updateAccessToken, logout } from '../store/reducers/auth';
import isTokenExpired from './tokenExp';
import { store } from 'store';

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL
});

let isRefreshing = false;

axiosInstance.interceptors.request.use(
  async (config) => {
    const { auth } = store.getState();
    const { token, refreshToken } = auth;

    const isLoginRequest = config.url.endsWith('/login') && config.method === 'post';

    if (token && !isLoginRequest) {
      config.headers.Authorization = token;

      const isTokenExpiredValue = isTokenExpired(token);

      if (isTokenExpiredValue && !isRefreshing) {
        isRefreshing = true;

        try {
          const response = await axiosInstance.post('/refresh-token', { refreshToken });
          console.log('the response from refresh token is', response);

          store.dispatch(updateAccessToken(response.data.token));

          config.headers.Authorization = response.data.token;

          return config;
        } catch (error) {
          // Handle any errors during the token refresh process (e.g., logout the user)
          store.dispatch(logout());
        } finally {
          isRefreshing = false;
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
