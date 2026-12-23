
const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser
} = require('../controllers/userauthcontroller');

const upload = require('../middleware/upload');

router.post(
    '/register',
    upload.single('profilePicture'),
    registerUser
);

router.post('/login', loginUser);

module.exports = router;
