import { Server } from 'socket.io';
import { ENV } from './env.js';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: ENV.CLIENT_URL,
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    console.log(`[Socket.IO Initialized] Client connected: ${socket.id}`);

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    console.warn('[Socket.IO Warning] Attempted to access socket before initialization.');
    return null;
  }
  return io;
};

export const emitSocketEvent = (eventName, data) => {
  try {
    const socketServer = getIO();
    if (socketServer) {
      socketServer.emit(eventName, data);
      console.log(`[Socket.IO Emitter] Event '${eventName}' broadcasted.`);
    }
  } catch (err) {
    console.error(`[Socket.IO Emitter Error]:`, err.message);
  }
};
