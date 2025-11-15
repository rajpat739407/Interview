const express = require('express');
const mongoose = require("mongoose");
const dotenv = require('dotenv');
const { connectDB } = require('./connection/conn');
const router = require("./routes/userRoutes");
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// REMOVE THIS — this caused your error
// app.use()

// MIDDLEWARE
app.use(express.json());
app.use(cors());

// ROUTES
app.use("/api", router);

// CONNECT DB
connectDB();

// TEST ROUTE
app.get('/', (req, res) => {
    res.send("API is running...");
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
