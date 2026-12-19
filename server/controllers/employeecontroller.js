
const Employee = require('../employee');

// CREATE
const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        res.status(201).json({ message: "Employee created successfully", data: employee });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// READ ALL
const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json({ data: employees });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// READ ONE
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.status(200).json({ data: employee });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE
const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id, req.body,
            { new: true, runValidators: true }
        );
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.status(200).json({ message: "Employee updated successfully", data: employee });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.status(200).json({ message: "Employee deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
};
