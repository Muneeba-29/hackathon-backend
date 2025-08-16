const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const reviewRoutes = require("./routes/reviews");
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());
app.get('/ping', (req, res) => {
  res.send('PONG');
});

mongoose.connect("mongodb+srv://ibnehawwa29:039SnXA79uotKF5I@cluster0.s97qymq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB connection error:", err.message));

app.use("/api/auth", authRoutes);
app.use("/api/reviews", reviewRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
