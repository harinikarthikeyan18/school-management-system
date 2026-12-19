
const express = require('express');
const router = express.Router();

const {
    createFaculty,
    getFaculties,
    getFacultyById,
    updateFaculty,
    deleteFaculty
} = require('../controllers/facultycontroller');

router.post('/', createFaculty);
router.get('/', getFaculties);
router.get('/:id', getFacultyById);
router.put('/:id', updateFaculty);
router.delete('/:id', deleteFaculty);

module.exports = router;
