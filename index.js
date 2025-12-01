import express from "express";
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello from Node.js!");
});

// Beispielroute:
app.get("/api/test", (req, res) => {
    res.json({ message: "API is running!" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));