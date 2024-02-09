import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: []
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      const { notification, time, userId } = action.payload;
      state.notifications.unshift({ notification, time, userId });
    },
    removeNotification: (state, action) => {
      const indexToRemove = action.payload;
      state.notifications.splice(indexToRemove, 1);
    },
    clearNotifications: (state) => {
      state.notifications = [];
    }
  }
});

export default notificationsSlice.reducer;

export const { addNotification, clearNotifications, removeNotification } = notificationsSlice.actions;
