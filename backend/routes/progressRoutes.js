const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const { getProgress, toggleMilestone, uploadEvidence } = require('../controllers/progressController');

router.get('/:roadmapId', protect, getProgress);
router.put('/:roadmapId/milestone/:milestoneId', protect, toggleMilestone);
router.post('/:roadmapId/evidence', protect, uploadEvidence);

module.exports = router;
