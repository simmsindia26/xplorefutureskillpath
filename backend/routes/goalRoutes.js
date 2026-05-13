const router = require('express').Router();
const { generateGoal, getMyGoal } = require('../controllers/goalController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, generateGoal);
router.get('/me', protect, getMyGoal);

module.exports = router;
