
const Parent = require('../parents');

// CREATE
const createParent = async (req, res) => {
    try {
        const parent = await Parent.create(req.body);
        res.status(201).json({
            message: "Parent created successfully",
            data: parent
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// READ ALL
const getParents = async (req, res) => {
    try {
        const parents = await Parent.find();
        res.status(200).json({ data: parents });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// READ ONE
const getParentById = async (req, res) => {
    try {
        const parent = await Parent.findById(req.params.id);

        if (!parent) {
            return res.status(404).json({ message: "Parent not found" });
        }

        res.status(200).json({ data: parent });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// UPDATE
const updateParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!parent) {
            return res.status(404).json({ message: "Parent not found" });
        }

        res.status(200).json({
            message: "Parent updated successfully",
            data: parent
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// DELETE
const deleteParent = async (req, res) => {
    try {
        const parent = await Parent.findByIdAndDelete(req.params.id);

        if (!parent) {
            return res.status(404).json({ message: "Parent not found" });
        }

        res.status(200).json({
            message: "Parent deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createParent,
    getParents,
    getParentById,
    updateParent,
    deleteParent
};
