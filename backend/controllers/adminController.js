const User = require('../models/User');
const Roadmap = require('../models/Roadmap');
const Career = require('../models/Career');
const Interest = require('../models/Interest');
const Weakness = require('../models/Weakness');
const Post = require('../models/Post');

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [userCount, roadmapCount, careerCount, postCount] = await Promise.all([
      User.countDocuments(),
      Roadmap.countDocuments(),
      Career.countDocuments(),
      Post.countDocuments(),
    ]);
    res.json({ userCount, roadmapCount, careerCount, postCount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
const updateUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.role = req.body.role;
    await user.save();
    res.json({ message: 'Role updated', role: user.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CRUD for Careers
const createCareer = async (req, res) => {
  try {
    const career = await Career.create(req.body);
    res.status(201).json(career);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCareer = async (req, res) => {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(career);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCareer = async (req, res) => {
  try {
    await Career.findByIdAndDelete(req.params.id);
    res.json({ message: 'Career removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CRUD for Interests
const createInterest = async (req, res) => {
  try {
    const interest = await Interest.create(req.body);
    res.status(201).json(interest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateInterest = async (req, res) => {
  try {
    const interest = await Interest.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(interest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteInterest = async (req, res) => {
  try {
    await Interest.findByIdAndDelete(req.params.id);
    res.json({ message: 'Interest removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CRUD for Weaknesses
const createWeakness = async (req, res) => {
  try {
    const weakness = await Weakness.create(req.body);
    res.status(201).json(weakness);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateWeakness = async (req, res) => {
  try {
    const weakness = await Weakness.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(weakness);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteWeakness = async (req, res) => {
  try {
    await Weakness.findByIdAndDelete(req.params.id);
    res.json({ message: 'Weakness removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getStats, getAllUsers, updateUserRole, deleteUser,
  createCareer, updateCareer, deleteCareer,
  createInterest, updateInterest, deleteInterest,
  createWeakness, updateWeakness, deleteWeakness,
};
