const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const PORT = process.env.PORT || 3000;
const { errorHandler } = require('./middlewares/errorHandler');
const bookRoutes = require('./routes/bookRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
const app = express();
app.use(cors());
app.use(express.json());
connectDB();



// Middleware
app.use(cors());
app.use(express.json()); // Enable parsing JSON payloads
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/books', bookRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.send('Library Management API is running...');
});

// Error handling middleware
app.use(errorHandler);



app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
console.log(`API Endpoint: http://localhost:${PORT}`);

