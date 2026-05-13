const Roadmap = require('../models/Roadmap');
const Career = require('../models/Career');
const Interest = require('../models/Interest');
const Weakness = require('../models/Weakness');


// 🧠 Helper: safely parse array
const parseArray = (field) => {
  if (!field) return [];
  if (Array.isArray(field)) return field;
  if (typeof field === "string") {
    try {
      return JSON.parse(field);
    } catch {
      return [field];
    }
  }
  return [];
};


// @desc    Get all roadmaps (with filters)
// @route   GET /api/roadmaps
const getRoadmaps = async (req, res) => {
  try {
    const { career, interest, difficulty, search, weakness } = req.query;
    const filter = {};

    if (difficulty) filter.difficulty = difficulty;
    if (search) filter.title = { $regex: search, $options: 'i' };

    // Convert filter names → ObjectIds
    if (career) {
      const careerDoc = await Career.findOne({ name: career });
      if (careerDoc) filter.careers = careerDoc._id;
    }

    if (interest) {
      const interestDoc = await Interest.findOne({ name: interest });
      if (interestDoc) filter.interests = interestDoc._id;
    }

    if (weakness) {
      const weaknessDoc = await Weakness.findOne({ name: weakness });
      if (weaknessDoc) filter.weaknesses = weaknessDoc._id;
    }

    const roadmaps = await Roadmap.find(filter)
      .populate('careers', 'name')
      .populate('interests', 'name')
      .populate('weaknesses', 'name')
      .populate('createdBy', 'name')
      .sort('-createdAt');

    res.json(roadmaps);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Get single roadmap
// @route   GET /api/roadmaps/:id
const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id)
      .populate('careers', 'name')
      .populate('interests', 'name')
      .populate('weaknesses', 'name')
      .populate('createdBy', 'name');

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    res.json(roadmap);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Create roadmap
// @route   POST /api/roadmaps
const createRoadmap = async (req, res) => {
  try {
    let {
      title,
      description,
      careers,
      interests,
      weaknesses,
      difficulty,
      milestones,
      isCustom
    } = req.body;

    if (!title || !description || !difficulty) {
      return res.status(400).json({
        message: 'Title, description, and difficulty are required'
      });
    }

    // 🔥 Fix stringified arrays
    careers = parseArray(careers);
    interests = parseArray(interests);
    weaknesses = parseArray(weaknesses);

    // 🔥 Convert names → ObjectIds
    const careerDocs = await Career.find({ name: { $in: careers } });
    const interestDocs = await Interest.find({ name: { $in: interests } });
    const weaknessDocs = await Weakness.find({ name: { $in: weaknesses } });

    const roadmap = await Roadmap.create({
      title,
      description,
      careers: careerDocs.map(c => c._id),
      interests: interestDocs.map(i => i._id),
      weaknesses: weaknessDocs.map(w => w._id),
      difficulty,
      milestones,
      isCustom: isCustom || false,
      createdBy: req.user._id,
    });

    res.status(201).json(roadmap);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Update roadmap
// @route   PUT /api/roadmaps/:id
const updateRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    let { careers, interests, weaknesses } = req.body;

    // 🔥 Fix stringified arrays
    careers = parseArray(careers);
    interests = parseArray(interests);
    weaknesses = parseArray(weaknesses);

    // 🔥 Convert names → ObjectIds
    if (careers.length) {
      const careerDocs = await Career.find({ name: { $in: careers } });
      req.body.careers = careerDocs.map(c => c._id);
    }

    if (interests.length) {
      const interestDocs = await Interest.find({ name: { $in: interests } });
      req.body.interests = interestDocs.map(i => i._id);
    }

    if (weaknesses.length) {
      const weaknessDocs = await Weakness.find({ name: { $in: weaknesses } });
      req.body.weaknesses = weaknessDocs.map(w => w._id);
    }

    Object.assign(roadmap, req.body);

    const updated = await roadmap.save();

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// @desc    Delete roadmap
// @route   DELETE /api/roadmaps/:id
const deleteRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    await roadmap.deleteOne();

    res.json({ message: 'Roadmap removed' });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  getRoadmaps,
  getRoadmap,
  createRoadmap,
  updateRoadmap,
  deleteRoadmap
};