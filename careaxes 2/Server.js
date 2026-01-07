const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
mongoose
  .connect(
    "mongodb+srv://Rakeshpatel:nikki@mern.ciuiu.mongodb.net/simplelogin?retryWrites=true&w=majority"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

// Create demo user (RUN ONLY ONCE)
app.get("/create-user", async (req, res) => {
  const existing = await User.findOne({ username: "admin" });

  if (existing) {
    return res.send("User already exists");
  }

  const user = new User({
    username: "Rakesh",
    password: "123456",
  });

  await user.save();
  res.send("Demo user created");
});

// Login API (NO JWT, NO HASHING)
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    if (user.password !== password) {
      return res.json({ success: false, message: "Wrong password" });
    }

    res.json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
