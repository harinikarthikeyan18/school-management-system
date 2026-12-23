
const express = require('express');
const router = express.Router();

const {
    registerAdmin,
    loginAdmin
} = require('../controllers/authcontroller');

const upload = require('../middleware/upload');

// Admin registration with profile picture
router.post(
    '/register',
    upload.single('profilePicture'),
    registerAdmin
);

// Admin login
router.post('/login', loginAdmin);

module.exports = router;
