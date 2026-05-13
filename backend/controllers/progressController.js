const Progress = require('../models/Progress');
const Roadmap = require('../models/Roadmap');

// @desc    Get user progress for a roadmap
// @route   GET /api/progress/:roadmapId
const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });
    if (!progress) {
      progress = { completedMilestones: [], evidence: [], progressPercentage: 0 };
    }
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle milestone completion
// @route   PUT /api/progress/:roadmapId/milestone/:milestoneId
const toggleMilestone = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.roadmapId);
    if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });

    let progress = await Progress.findOne({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });

    if (!progress) {
      progress = new Progress({
        userId: req.user._id,
        roadmapId: req.params.roadmapId,
        completedMilestones: [],
        evidence: [],
      });
    }

    const milestoneId = req.params.milestoneId;
    const idx = progress.completedMilestones.indexOf(milestoneId);
    if (idx > -1) {
      progress.completedMilestones.splice(idx, 1);
    } else {
      progress.completedMilestones.push(milestoneId);
    }

    progress.progressPercentage = Math.round(
      (progress.completedMilestones.length / roadmap.milestones.length) * 100
    );

    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload evidence
// @route   POST /api/progress/:roadmapId/evidence
const uploadEvidence = async (req, res) => {
  try {
    const { milestoneId, type, url } = req.body;
    let progress = await Progress.findOne({
      userId: req.user._id,
      roadmapId: req.params.roadmapId,
    });

    if (!progress) {
      progress = new Progress({
        userId: req.user._id,
        roadmapId: req.params.roadmapId,
        completedMilestones: [],
        evidence: [],
      });
    }

    progress.evidence.push({ milestoneId, type, url });
    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProgress, toggleMilestone, uploadEvidence };
