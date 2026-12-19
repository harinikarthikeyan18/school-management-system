
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
const studentRoutes = require('./routers/studentroutes');
const parentRoutes = require('./routers/parentsroutes');
const employeeRoutes = require('./routers/employeeroutes');
const facultyRoutes = require('./routers/facultyroutes');

// Create Express Application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
    res.send("School Management API is running");
});

// Connect All Routes
app.use('/students', studentRoutes);
app.use('/parents', parentRoutes);
app.use('/employees', employeeRoutes);
app.use('/faculty', facultyRoutes);

// Database Connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch((error) => {
        console.log("Database Connection Error:", error.message);
    });
