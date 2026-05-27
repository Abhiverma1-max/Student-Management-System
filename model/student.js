const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    contact: {
        type: String,
        require: true
    },
    gender: {
        type: String,
        require: true
    },
    country: {
        type: String,
        require: true
    },
    dob: {
        type: String,
        require: true
    },
    address: {
        type: String,
        require: true
    },
    course: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
});

module.exports = mongoose.model('student', studentSchema)