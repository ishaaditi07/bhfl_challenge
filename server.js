const express = require("express");
const cors = require("cors");
const { processBFHL } = require("./utils/bfhl");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("frontend"));

app.post("/bfhl", (req, res) => {
    try {
        const result = processBFHL(req.body.data || []);
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));