const Post = require('../models/Post');
const Endorsement = require('../models/Endorsement');
const Roadmap = require('../models/Roadmap');
const User = require('../models/User');

// @desc    Get community feed
// @route   GET /api/community/feed
const getFeed = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const posts = await Post.find()
      .populate('userId', 'name avatar')
      .populate('roadmapId', 'title')
      .populate('comments.userId', 'name avatar')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create post
// @route   POST /api/community/posts
const createPost = async (req, res) => {
  try {
    const { type, content, roadmapId, milestoneTitle } = req.body;
    if (!content || !type) {
      return res.status(400).json({ message: 'Content and type are required' });
    }
    const post = await Post.create({
      userId: req.user._id, type, content, roadmapId, milestoneTitle,
    });
    const populated = await post.populate('userId', 'name avatar');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like/unlike post
// @route   PUT /api/community/posts/:id/like
const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const idx = post.likes.indexOf(req.user._id);
    if (idx > -1) {
      post.likes.splice(idx, 1);
    } else {
      post.likes.push(req.user._id);
    }
    await post.save();
    res.json({ likes: post.likes.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add comment
// @route   POST /api/community/posts/:id/comments
const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ userId: req.user._id, content: req.body.content });
    await post.save();
    const populated = await post.populate('comments.userId', 'name avatar');
    res.json(populated.comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Endorse a milestone
// @route   POST /api/community/endorse
const endorseMilestone = async (req, res) => {
  try {
    const { toUserId, roadmapId, milestoneId, message } = req.body;
    const endorsement = await Endorsement.create({
      fromUserId: req.user._id, toUserId, roadmapId, milestoneId, message,
    });
    res.status(201).json(endorsement);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Already endorsed this milestone' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's profile (public)
// @route   GET /api/community/profile/:userId
const getUserProfile = async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.params.userId)
      .populate('interests', 'name')
      .populate('weaknesses', 'name')
      .populate('careers', 'name')
      .select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const endorsements = await Endorsement.countDocuments({ toUserId: user._id });
    const posts = await Post.find({ userId: user._id }).sort('-createdAt').limit(10);

    res.json({ user, endorsements, posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const shareMilestone = async (req, res) => {
  try {
    const { roadmapId, milestoneId, message } = req.body;

    // Validate if roadmapId and milestoneId are provided
    if (!roadmapId || !milestoneId) {
      return res.status(400).json({ message: 'Roadmap ID and Milestone ID are required' });
    }

    // Find the roadmap by ID and populate the milestones array
    const roadmap = await Roadmap.findById(roadmapId).populate('milestones');  // Populate milestones

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    // Find the specific milestone within the roadmap's milestones array
    const milestone = roadmap.milestones.id(milestoneId);  // Access the embedded milestone using .id()

    if (!milestone) {
      return res.status(404).json({ message: 'Milestone not found in this roadmap' });
    }

    // Create a new post to share the milestone
    const post = await Post.create({
      userId: req.user._id,  // The user sharing the milestone
      type: 'milestone',     // Type of post
      content: message || 'I just completed a milestone!',  // Optional message
      milestoneId,           // Attach the milestoneId to the post
      roadmapId: roadmap._id,  // Attach the roadmapId to the post
    });

    // Populate the post with user information (name, avatar)
    const populatedPost = await post.populate('userId', 'name avatar');

    // Return the populated post
    res.status(201).json(populatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
module.exports = { getFeed, createPost, toggleLike, addComment, endorseMilestone, getUserProfile,shareMilestone };
