const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const patientSchema = new Schema({
    name: String,
    age: String,
    weight: Number,
    gender: String,
    address: String,
    phone: String,
    email: String,
});

module.exports = mongoose.model("Patient", patientSchema);