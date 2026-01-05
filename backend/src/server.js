const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => res.send("Todo API running"));

// Use routes directory (routes are wrappers to controllers)
app.use("/api/auth", require("./routes/auth"));
app.use("/api/todos", require("./routes/todos"));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
