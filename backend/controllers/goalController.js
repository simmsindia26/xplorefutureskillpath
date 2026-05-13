const Goal = require('../models/Goal');
const Roadmap = require('../models/Roadmap');

// @desc    Generate goal and get recommended roadmaps
// @route   POST /api/goals/generate
const generateGoal = async (req, res) => {
  try {
    const { career, interests, weaknesses, experienceLevel } = req.body;
    if (!career || !experienceLevel) {
      return res.status(400).json({ message: 'Career and experience level are required' });
    }

    // Find matching roadmaps based on career, interests, weaknesses, and difficulty
    const orConditions = [{ careers: career }];
    if (interests && interests.length) orConditions.push({ interests: { $in: interests } });
    if (weaknesses && weaknesses.length) orConditions.push({ weaknesses: { $in: weaknesses } });

    const filter = { $or: orConditions };
    if (experienceLevel) filter.difficulty = experienceLevel;

    const matchedRoadmaps = await Roadmap.find(filter)
      .populate('careers', 'name')
      .populate('interests', 'name')
      .populate('weaknesses', 'name')
      .limit(10);

    // Create or update goal
    const goal = await Goal.findOneAndUpdate(
      { userId: req.user._id },
      {
        userId: req.user._id,
        career,
        interests: interests || [],
        weaknesses: weaknesses || [],
        experienceLevel,
        recommendedRoadmaps: matchedRoadmaps.map((r) => r._id),
      },
      { upsert: true, new: true }
    ).populate('recommendedRoadmaps');

    res.json({ goal, recommendedRoadmaps: matchedRoadmaps });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's goal
// @route   GET /api/goals/me
const getMyGoal = async (req, res) => {
  try {
    const goal = await Goal.findOne({ userId: req.user._id })
      .populate('career', 'name')
      .populate('interests', 'name')
      .populate('weaknesses', 'name')
      .populate('recommendedRoadmaps');
    if (!goal) return res.status(404).json({ message: 'No goal set yet' });
    res.json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { generateGoal, getMyGoal };
