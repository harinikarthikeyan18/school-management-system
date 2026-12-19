
const mongoose = require('mongoose');
const employeeSchema = new mongoose.Schema({
    employeeName: {
        type: String,
        required: true
    },
    employeeId: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    department: {
        type: String
    },
    joiningDate: {
        type: Date,
        default: Date.now
    }
});
const Employee = mongoose.model('Employee', employeeSchema);
module.exports = Employee;
