
const express = require("express");

const app = express();

const PORT = 3000;

// Home route
app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to DevOps Project!</h1>
        <h2>My First CI/CD Application</h2>
        <p>Successfully running Node.js application.</p>
    `);
});

// Health check route
app.get("/health", (req, res) => {
    res.json({
        status: "UP",
        message: "Application is healthy"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
