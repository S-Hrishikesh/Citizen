require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/citizen-db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(async () => {
    console.log('📊 Connected to MongoDB successfully');
    
    // Clean up old geospatial indexes
    try {
      const db = mongoose.connection.db;
      const collections = await db.listCollections().toArray();
      const issuesCollectionExists = collections.some(c => c.name === 'issues');
      
      if (issuesCollectionExists) {
        const idxCursor = db.collection('issues').listIndexes();
        const indexInfo = await idxCursor.toArray();
        console.log('Current indexes:', indexInfo.map(i => i.name));
        
        for (const idx of indexInfo) {
          if (idx.key && idx.key.location === '2dsphere') {
            await db.collection('issues').dropIndex(idx.name);
            console.log(`🗑️ Dropped geospatial index: ${idx.name}`);
          }
        }
      }
    } catch (err) {
      console.log('ℹ️ Index cleanup info:', err.message);
    }
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
const issueRoutes = require('./routes/issues');
const userRoutes = require('./routes/users');
const categoryRoutes = require('./routes/categories');
const statsRoutes = require('./routes/statistics');

app.use('/api/issues', issueRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/statistics', statsRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ error: message });
});

// Start server
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`🚀 CitiZen Issue Processing System running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing server gracefully');
  server.close(() => {
    console.log('Server closed');
    mongoose.connection.close();
  });
});

module.exports = app;
