// backend/server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Config
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecoloop';

// Avoid mongoose strictQuery warnings
mongoose.set('strictQuery', false);

// Helper to register routes (same regardless of DB status)
function registerRoutes() {
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/users', require('./routes/users'));
  app.use('/api/stations', require('./routes/stations'));
  app.use('/api/returns', require('./routes/returns'));
  app.use('/api/checkout', require('./routes/checkout'));
  app.use('/api/dashboard', require('./routes/dashboard'));
  app.use('/api/chat', require('./routes/chat'));

  // Health check
  app.get('/api/health', (req, res) => {
    const dbState = mongoose.connection.readyState === 1 ? 'connected' : 'not connected';
    res.json({ status: 'OK', db: dbState, message: 'EcoLoop API running' });
  });
}

async function startServer() {
  // Try to connect to MongoDB (fail fast if not reachable)
  try {
    // serverSelectionTimeoutMS makes it fail fast if Atlas/host unreachable
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      // NOTE: do NOT pass useNewUrlParser/useUnifiedTopology here to avoid deprecation warnings
    });

    console.log('✅ Connected to MongoDB');
    registerRoutes();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT} (with DB)`);
    });
  } catch (err) {
    // DB connection failed — log useful info but still start server so frontend/dev can work (in-memory fallback routes handle this)
    console.error('❌ MongoDB Connection Failed');
    console.error(err.message);

    // Register routes anyway (routes should check mongoose.connection.readyState or use in-memory fallback)
    registerRoutes();

    app.listen(PORT, () => {
      console.log(`⚠️ Server running on http://localhost:${PORT} WITHOUT DB (in-memory fallback)`);
    });
  }
}

startServer();
