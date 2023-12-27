import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  token: '',
  refreshToken: '',
  userId: '',
  username: '',
  role: [],
  gender: ''
};

const auth = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.userId = action.payload.userId;
      state.username = action.payload.username;
      state.role = action.payload.role;
      state.gender = action.payload.gender;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = '';
      state.refreshToken = '';
      state.userId = '';
      state.username = '';
      state.role = [];
      state.gender = '';
    },
    updateAccessToken: (state, action) => {
      state.token = action.payload;
    }
  }
});

export default auth.reducer;

export const { loginSuccess, logout, updateAccessToken } = auth.actions;
