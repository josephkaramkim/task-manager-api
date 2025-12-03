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
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);