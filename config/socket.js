let io;

/**
 * Initialize Socket.IO instance
 * @param {Object} httpServer - HTTP server instance
 * @returns {Object} Socket.IO instance
 */
const initSocket = (httpServer) => {
  const { Server } = require('socket.io');
  
  io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });

  return io;
};

/**
 * Get Socket.IO instance
 * @returns {Object} Socket.IO instance
 */
const getIO = () => {
  if (!io) {
    throw new Error('Socket.IO not initialized! Call initSocket first.');
  }
  return io;
};

module.exports = { initSocket, getIO };
