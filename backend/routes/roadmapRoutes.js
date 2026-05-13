const router = require('express').Router();
const { getRoadmaps, getRoadmap, createRoadmap, updateRoadmap, deleteRoadmap } = require('../controllers/roadmapController');
const { protect } = require('../middleware/auth');

router.get('/', getRoadmaps);
router.get('/:id', getRoadmap);
router.post('/', protect, createRoadmap);
router.put('/:id', protect, updateRoadmap);
router.delete('/:id', protect, deleteRoadmap);

module.exports = router;
