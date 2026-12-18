import express from "express";
// Create Express application
const app = express();
// Middlewarek
app.use(express.json());
// GET route
app.get("/", (req, res) => {
    res.send("Welcome to my Transportation SaaS API!");
});
// Start server
const PORT = 8000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});
