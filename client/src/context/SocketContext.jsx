import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [incomingCall, setIncomingCall] = useState(null);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_SERVER_URL || 'http://localhost:5000', {
      autoConnect: true
    });

    setSocket(newSocket);

    newSocket.on('online_users_list', (usersList) => {
      setOnlineUsers(usersList);
    });

    newSocket.on('incoming_call', (callData) => {
      setIncomingCall(callData);
    });

    newSocket.on('call_ended', () => {
      setIncomingCall(null);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (socket && user?._id) {
      socket.emit('user_online', user._id);
    }
  }, [socket, user]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers, incomingCall, setIncomingCall }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
