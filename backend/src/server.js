import http from 'http';
import app from './app.js';
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';
import { initSocket } from './config/socket.js';

const server = http.createServer(app);

// Initialize Socket.io on server
initSocket(server);

// Connect Prisma DB & Start Express Server
const startServer = async () => {
  try {
    await connectDB();

    server.listen(ENV.PORT, () => {
      console.log(`\n==================================================`);
      console.log(`🚀 BIFROST Backend Server running in [${ENV.NODE_ENV}] mode`);
      console.log(`🌐 Server Port: http://localhost:${ENV.PORT}`);
      console.log(`💚 Health Check: http://localhost:${ENV.PORT}/health`);
      console.log(`==================================================\n`);
    });
  } catch (error) {
    console.error('Failed to start BIFROST backend server:', error);
    process.exit(1);
  }
};

startServer();
