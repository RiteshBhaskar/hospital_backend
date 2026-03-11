const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const patientRoutes = require('./routes/patientRoutes.js');
const connectDB = require("./config/db");
const PORT = process.env.PORT || 3000;
dotenv.config();

// Connect Database


const app = express();
app.use(cors());
app.use(express.json());
connectDB();
// Middleware (important for JSON requests)

app.use('/api', patientRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("Server running successfully 🚀");
});

// Port


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API Endpoint: http://localhost:${PORT}/api/patients`);
});