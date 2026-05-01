const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for reading JSON request bodies
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// Simple API route
app.get("/api/message", (req, res) => {
  res.json({
    message: "This is a simple Express API",
    status: "success",
  });
});

// Example POST route
app.post("/api/echo", (req, res) => {
  res.json({
    youSent: req.body,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
