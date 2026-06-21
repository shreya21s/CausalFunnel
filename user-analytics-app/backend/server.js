const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Configure environment variables
dotenv.config();

// Connect to MongoDB database
connectDB();

const app = express();

// Middlewares
app.use(cors()); // Enable cross-origin resource sharing for tracking client and React frontend
app.use(express.json()); // Parse JSON payloads

// Mount API Route Endpoints
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/sessions', require('./routes/sessionRoutes'));
app.use('/api/heatmap', require('./routes/heatmapRoutes'));

// Root Endpoint check
app.get('/', (req, res) => {
  res.json({ message: 'User Analytics API is running...' });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Server] Running on port ${PORT}`);
});
