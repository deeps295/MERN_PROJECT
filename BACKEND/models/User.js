const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'warden', 'technician', 'admin'],
    default: 'student'
  },
  rollNo: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  block: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  room: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  department: {
    type: String,
    required: function() { return this.role === 'warden' || this.role === 'technician'; }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);