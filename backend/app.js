const express = require("express");
const app = express();

// Middleware to read JSON
app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("LogiTrack Backend is running");
});

// Start server
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const orderRoutes = require("./routes/orderRoutes");
app.use("/api", orderRoutes);

const connectDB = require("./config/db");
connectDB();