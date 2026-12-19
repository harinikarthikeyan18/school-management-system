
const mongoose = require('mongoose');

const parentSchema = new mongoose.Schema({

    parentName: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    email: {
        type: String
    },

    occupation: {
        type: String
    },

    address: {
        type: String
    }

});

const Parent = mongoose.model('Parent', parentSchema);

module.exports = Parent;
