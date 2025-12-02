// Import mongoose 
const mongoose = require('mongoose');

// Create database schema structure
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  desciprtion: {
    type: String
  },
  completed : {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);