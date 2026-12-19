
const mongoose = require('mongoose');
const facultySchema = new mongoose.Schema({
    facultyName: {
        type: String,
        required: true
    },
    facultyId: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    experience: {
        type: Number
    },
    department: {
        type: String
    }
});
const Faculty = mongoose.model('Faculty', facultySchema);
module.exports = Faculty;
