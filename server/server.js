const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Import routes
const jobRoutes = require("./routes/jobRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("JobTrack Backend is Running!");
});

// Register job routes
app.use("/api/jobs", jobRoutes);

// Check environment variables
if (!process.env.MONGODB_URI) {
  console.error("Error: MONGODB_URI is missing in the .env file.");
  process.exit(1);
}

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB Connected Successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

startServer();