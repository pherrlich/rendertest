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

app.get("/api/test/:param", (req, res) => {
    var param = req.params.param;
    res.json({ message: "You send this parameter: " + param + "!" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));