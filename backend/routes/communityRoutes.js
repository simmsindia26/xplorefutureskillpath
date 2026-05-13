const router = require('express').Router();
const { getFeed, createPost, toggleLike, addComment, endorseMilestone, getUserProfile,shareMilestone } = require('../controllers/communityController');
const { protect } = require('../middleware/auth');

router.get('/feed', getFeed);
router.post('/posts', protect, createPost);
router.put('/posts/:id/like', protect, toggleLike);
router.post('/posts/:id/comments', protect, addComment);
router.post('/endorse', protect, endorseMilestone);
router.get('/profile/:userId', getUserProfile);
router.post('/shareMilestone', protect,shareMilestone);

module.exports = router;
