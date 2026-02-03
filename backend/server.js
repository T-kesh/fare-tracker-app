const app = require('./app');
const config = require('./config/env');
const connectDB = require('./config/db');

/**
 * Server Entry Point
 * This file starts the Express server and connects to MongoDB
 * 
 * How it works:
 * 1. Load environment variables (handled in config/env.js)
 * 2. Connect to MongoDB database
 * 3. Start Express server on specified port
 * 4. Handle shutdown gracefully
 */

/**
 * Start the server
 */
const startServer = async () => {
  try {
    // Connect to MongoDB
    console.log('🔄 Connecting to MongoDB...');
    await connectDB();

    // Start Express server
    const PORT = config.port;
    const server = app.listen(PORT, () => {
      console.log('');
      console.log('🚀 ================================');
      console.log(`✅ Server running in ${config.nodeEnv} mode`);
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
      console.log(`📱 Client URL: ${config.clientUrl}`);
      console.log('🚀 ================================');
      console.log('');
      console.log('Available endpoints:');
      console.log(`   - Health Check: http://localhost:${PORT}/health`);
      console.log(`   - Auth: http://localhost:${PORT}/api/auth`);
      console.log(`   - Profile: http://localhost:${PORT}/api/profile`);
      console.log(`   - Fares: http://localhost:${PORT}/api/fares`);
      console.log('');
    });

    // ============ GRACEFUL SHUTDOWN ============

    /**
     * Handle SIGTERM signal (sent by hosting platforms during deployment)
     */
    process.on('SIGTERM', () => {
      console.log('👋 SIGTERM received. Shutting down gracefully...');
      server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
      });
    });

    /**
     * Handle SIGINT signal (Ctrl+C in terminal)
     */
    process.on('SIGINT', () => {
      console.log('👋 SIGINT received. Shutting down gracefully...');
      server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
      });
    });

    /**
     * Handle uncaught exceptions
     */
    process.on('uncaughtException', (error) => {
      console.error('❌ Uncaught Exception:', error);
      console.error('🔄 Shutting down...');
      process.exit(1);
    });

    /**
     * Handle unhandled promise rejections
     */
    process.on('unhandledRejection', (error) => {
      console.error('❌ Unhandled Rejection:', error);
      console.error('🔄 Shutting down...');
      server.close(() => {
        process.exit(1);
      });
    });

  } catch (error) {
    console.error('❌ Server startup failed:', error);
    process.exit(1);
  }
};

// Start the server
startServer();
