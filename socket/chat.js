const { extractToken, verifyToken } = require('../utils/token');
const appEvents = require('../events/appEvents');

function setupChat(io) {
  io.use((socket, next) => {
    const token = socket.handshake.auth.token || extractToken(socket.handshake.headers);

    if (!token) {
      return next(new Error('No token provided'));
    }

    try {
      socket.user = verifyToken(token);
      next(); // allow the connection
    } catch (err) {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    const defaultRoom = 'general';
    socket.join(defaultRoom);
    console.log(`${socket.id} joined room ${defaultRoom}`);

    socket.to(defaultRoom).emit('systemMessage', `${socket.user.username} joined ${defaultRoom}`);

    socket.on('joinRoom', (room) => {
      if (!room || typeof room !== 'string') return;
      socket.join(room);
      console.log(`${socket.id} joined room ${room}`);
      io.to(room).emit('systemMessage', `${socket.user.username} joined ${room}`);
    });

    socket.on('chatMessage', (data) => {
      const room = (data && data.room) || defaultRoom;
      const message = data && data.message;

      if (!message || typeof message !== 'string' || !message.trim()) return;

      const payload = {
        room,
        username: socket.user.username,
        message: message.trim(),
        time: new Date().toISOString(),
      };

      io.to(room).emit('chatMessage', payload);

      console.log(`[${room}] ${payload.username}: ${payload.message}`);

      appEvents.emit('chatMessage', payload);
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
      io.to(defaultRoom).emit('systemMessage', `${socket.user.username} left the chat`);
    });
  });
}

module.exports = setupChat;
