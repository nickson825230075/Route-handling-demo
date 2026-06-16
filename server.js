const express = require("express");

const app = express();
const PORT = 3000;

// Middleware Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Route Handling!");
});

// About Route
app.get("/about", (req, res) => {
  res.send("<h1>About Us</h1>");
});

// Dynamic Route
app.get("/products/:id", (req, res) => {
  const id = req.params.id;
  res.send(`Viewing Product ID: ${id}`);
});

// Query String Route
app.get("/search", (req, res) => {
  const term = req.query.q;
  res.send(`Searching for: ${term}`);
});

// JSON Response Example
app.get("/api", (req, res) => {
  res.json({
    message: "API Working",
    status: "success"
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).send("Page Not Found");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});