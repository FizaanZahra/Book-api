// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const booksRouter = require('./routes/books');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Create an Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/books', booksRouter);

// Base route
app.get('/', (req, res) => {
  res.send({ status: 'ok', message: 'Book Inventory API' });
});

// Start function to connect to MongoDB and run server
async function start() {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://fizaan:fizaan123@cluster0.csayaop.mongodb.net/?appName=Cluster0';
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(` Server running at: http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
    process.exit(1);
  }
}

start();

// Centralized error handler (should be after routes)
app.use(errorHandler);
