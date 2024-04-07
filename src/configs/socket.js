import React, { createContext, useContext, useEffect, useState } from 'react';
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
  const [socket, setSocket] = useState(null); // State to store the socket instance

  useEffect(() => {
    if (token) {
      const newSocket = io(process.env.REACT_APP_SOCKET_SERVER_URL, {
        auth: {
          token: token
        }
      });

      newSocket.on('connect', () => {
        console.log('Connected to server');
      });

      newSocket.on('disconnect', () => {
        console.log('Disconnected from server');
      });

      // Listen for incoming notifications
      newSocket.on('notification', (notification) => {
        dispatch(addNotification({ notification, time: new Date(), userId }));
      });

      setSocket(newSocket); // Set the socket instance in state

      return () => {
        newSocket.disconnect();
      };
    }
  }, [dispatch, token, userId]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

SocketProvider.propTypes = {
  children: PropTypes.node.isRequired
};
