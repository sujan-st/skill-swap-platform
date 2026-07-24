/**
 * Socket.IO Real-time Handler
 * Handles: Online/Offline Presence, Direct Messaging, Typing Indicators, WebRTC Audio/Video Call Signaling
 */

const onlineUsers = new Map(); // userId -> socketId

const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log(`Socket Connected: ${socket.id}`);

    // Register User Online Status
    socket.on('user_online', (userId) => {
      if (userId) {
        onlineUsers.set(userId, socket.id);
        socket.userId = userId;
        io.emit('online_users_list', Array.from(onlineUsers.keys()));
        console.log(`User Online: ${userId} -> Socket ${socket.id}`);
      }
    });

    // Send Direct Message Real-Time Signal
    socket.on('send_direct_message', (data) => {
      const recipientSocketId = onlineUsers.get(data.recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('receive_direct_message', data);
      }
    });

    // Typing Indicators
    socket.on('typing_start', ({ recipientId }) => {
      const recipientSocketId = onlineUsers.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('user_typing', { userId: socket.userId });
      }
    });

    socket.on('typing_stop', ({ recipientId }) => {
      const recipientSocketId = onlineUsers.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('user_stopped_typing', { userId: socket.userId });
      }
    });

    // WebRTC Audio/Video Call Signaling
    socket.on('call_user', ({ userToCall, signalData, from, callerName, callType }) => {
      const recipientSocketId = onlineUsers.get(userToCall);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('incoming_call', {
          signal: signalData,
          from,
          callerName,
          callType: callType || 'video'
        });
      }
    });

    socket.on('answer_call', (data) => {
      const callerSocketId = onlineUsers.get(data.to);
      if (callerSocketId) {
        io.to(callerSocketId).emit('call_accepted', data.signal);
      }
    });

    socket.on('send_ice_candidate', ({ to, candidate }) => {
      const recipientSocketId = onlineUsers.get(to);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('receive_ice_candidate', candidate);
      }
    });

    socket.on('end_call', ({ to }) => {
      const recipientSocketId = onlineUsers.get(to);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('call_ended');
      }
    });

    // User Disconnect
    socket.on('disconnect', () => {
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        io.emit('online_users_list', Array.from(onlineUsers.keys()));
        console.log(`User Disconnected: ${socket.userId}`);
      }
    });
  });
};

module.exports = socketHandler;
