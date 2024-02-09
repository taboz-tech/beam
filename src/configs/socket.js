import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { io } from 'socket.io-client';
import PropTypes from 'prop-types';

import { addNotification } from 'store/reducers/notifications';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const auth = useSelector((state) => state.auth);
  const { token, userId } = auth;
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) {
      const socket = io(process.env.REACT_APP_SOCKET_SERVER_URL, {
        auth: {
          token: token
        }
      });

      socket.on('connect', () => {
        console.log('Connected to server');
      });

      socket.on('disconnect', () => {
        console.log('Disconnected from server');
      });

      // Listen for incoming notifications
      socket.on('notification', (notification) => {
        console.log('Received notification:', notification);
        dispatch(addNotification({ notification, time: new Date(), userId }));
      });

      return () => {
        socket.disconnect();
      };
    }
  }, [dispatch, token, userId]);

  return <SocketContext.Provider value={{}}>{children}</SocketContext.Provider>;
};

SocketProvider.propTypes = {
  children: PropTypes.node.isRequired
};
