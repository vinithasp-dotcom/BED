require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// Debug
console.log("Mongo URI:", process.env.MONGO_URI);

// ✅ Correct connection (no options)
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err.message);
});
npm init -y
// Route
app.get('/', (req, res) => {
    res.send("Server is running...");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(🚀 Server running on port ${PORT});
});