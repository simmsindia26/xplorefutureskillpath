const Enrollment = require('../models/Enrollment');
const Roadmap = require('../models/Roadmap');

// @desc    Enroll in a roadmap
// @route   POST /api/enrollments/:roadmapId
const enroll = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.roadmapId);
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });

    const existing = await Enrollment.findOne({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });
    if (existing) return res.status(400).json({ message: 'Already enrolled' });

    const enrollment = await Enrollment.create({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });
    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unenroll from a roadmap
// @route   DELETE /api/enrollments/:roadmapId
const unenroll = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOneAndDelete({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });
    if (!enrollment) return res.status(404).json({ message: 'Not enrolled' });
    res.json({ message: 'Unenrolled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all enrolled roadmaps for current user
// @route   GET /api/enrollments
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.user._id })
      .populate({
        path: 'roadmapId',
        populate: [
          { path: 'careers', select: 'name' },
          { path: 'interests', select: 'name' },
          { path: 'weaknesses', select: 'name' },
        ],
      })
      .sort({ enrolledAt: -1 });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Check if user is enrolled in a roadmap
// @route   GET /api/enrollments/:roadmapId/status
const checkEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });
    res.json({ enrolled: !!enrollment, enrollment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { enroll, unenroll, getMyEnrollments, checkEnrollment };
