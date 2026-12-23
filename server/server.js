const dns = require('node:dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import Routes
const studentRoutes = require('./routers/studentroutes');
const parentRoutes = require('./routers/parentsroutes');
const employeeRoutes = require('./routers/employeeroutes');
const facultyRoutes = require('./routers/facultyroutes');
const authRoutes = require('./routers/authroutes');
const userAuthRoutes = require('./routers/userauthroutes');

const authMiddleware = require('./middleware/authmiddleware');

// Create Express Application
const app = express();

// ================= MIDDLEWARE =================

// CORS configuration
const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());

// Profile picture uploads
app.use(
    '/uploads',
    express.static(path.join(__dirname, 'uploads'))
);

// ================= HOME ROUTE =================

app.get('/', (req, res) => {
    res.send('EduManage School Management API is running!');
});

// ================= AUTHENTICATION ROUTES =================

// Admin authentication
app.use('/auth', authRoutes);

// Normal user authentication
app.use('/auth/users', userAuthRoutes);

// ================= PROTECTED ROUTES =================

// Admin-only CRUD routes
app.use('/students', authMiddleware, studentRoutes);
app.use('/parents', authMiddleware, parentRoutes);
app.use('/faculty', authMiddleware, facultyRoutes);
app.use('/employees', authMiddleware, employeeRoutes);


// ================= DATABASE & SERVER =================

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {

        await mongoose.connect(process.env.MONGODB_URL);

        console.log('MongoDB Connected Successfully');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`EduManage server running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Server startup error:', error.message);
        process.exit(1);
    }
};

startServer();
