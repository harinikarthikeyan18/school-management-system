
const Faculty = require('../faculty');

// CREATE
const createFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.create(req.body);
        res.status(201).json({ message: "Faculty created successfully", data: faculty });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// READ ALL
const getFaculties = async (req, res) => {
    try {
        const faculties = await Faculty.find();
        res.status(200).json({ data: faculties });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// READ ONE
const getFacultyById = async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);
        if (!faculty) return res.status(404).json({ message: "Faculty not found" });
        res.status(200).json({ data: faculty });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE
const updateFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndUpdate(
            req.params.id, req.body,
            { new: true, runValidators: true }
        );
        if (!faculty) return res.status(404).json({ message: "Faculty not found" });
        res.status(200).json({ message: "Faculty updated successfully", data: faculty });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE
const deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findByIdAndDelete(req.params.id);
        if (!faculty) return res.status(404).json({ message: "Faculty not found" });
        res.status(200).json({ message: "Faculty deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createFaculty,
    getFaculties,
    getFacultyById,
    updateFaculty,
    deleteFaculty
};
