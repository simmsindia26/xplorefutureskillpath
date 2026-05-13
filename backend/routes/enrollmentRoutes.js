const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { enroll, unenroll, getMyEnrollments, checkEnrollment } = require('../controllers/enrollmentController');

router.get('/', protect, getMyEnrollments);
router.get('/:roadmapId/status', protect, checkEnrollment);
router.post('/:roadmapId', protect, enroll);
router.delete('/:roadmapId', protect, unenroll);

module.exports = router;
