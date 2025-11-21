const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const doctorSchema = new Schema({
    name: String,
    age: Number,
    degree: String,
    bmdc_reg: String,
    phone: String,
    email: String,
});

module.exports = mongoose.model("Doctor", doctorSchema);