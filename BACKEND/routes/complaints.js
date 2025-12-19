const express = require('express');
const multer = require('multer');
const path = require('path');
const Complaint = require('../models/Complaint');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Create complaint (Student only)
router.post('/', auth, authorize('student'), upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, block, room } = req.body;

    const complaint = new Complaint({
      title,
      description,
      category,
      student: req.user._id,
      block,
      room,
      image: req.file ? req.file.filename : null
    });

    await complaint.save();
    await complaint.populate('student', 'name rollNo');

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all complaints (Admin, Warden)
router.get('/', auth, authorize('admin', 'warden'), async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('student', 'name rollNo')
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get student's complaints
router.get('/my-complaints', auth, authorize('student'), async (req, res) => {
  try {
    const complaints = await Complaint.find({ student: req.user._id })
      .populate('assignedTo', 'name')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get technician's assigned tasks
router.get('/my-tasks', auth, authorize('technician'), async (req, res) => {
  try {
    const tasks = await Complaint.find({ 
      $or: [
        { assignedTo: req.user._id },
        { status: { $in: ['In Progress', 'Resolved'] } }
      ]
    })
      .populate('student', 'name rollNo')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update complaint status (Warden, Technician)
router.put('/:id/status', auth, authorize('warden', 'technician'), async (req, res) => {
  try {
    const { status } = req.body;
    
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('student', 'name rollNo');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add comment to complaint
router.post('/:id/comment', auth, async (req, res) => {
  try {
    const { comment } = req.body;
    
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.comments.push({
      user: req.user._id,
      comment
    });

    await complaint.save();
    await complaint.populate('comments.user', 'name');

    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Upload work photo (Technician)
router.post('/:id/work-photo', auth, authorize('technician'), upload.single('photo'), async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.workPhotos.push({
      photo: req.file.filename,
      uploadedBy: req.user._id
    });

    await complaint.save();
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;