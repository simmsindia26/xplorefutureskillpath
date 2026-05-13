const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { admin } = require('../middleware/admin');
const ctrl = require('../controllers/adminController');
const Career = require('../models/Career');
const Interest = require('../models/Interest');
const Weakness = require('../models/Weakness');

router.use(protect, admin);

router.get('/stats', ctrl.getStats);
router.get('/users', ctrl.getAllUsers);
router.put('/users/:id/role', ctrl.updateUserRole);
router.delete('/users/:id', ctrl.deleteUser);

// Careers CRUD
router.get('/careers', async (req, res) => { res.json(await Career.find().sort('name')); });
router.post('/careers', ctrl.createCareer);
router.put('/careers/:id', ctrl.updateCareer);
router.delete('/careers/:id', ctrl.deleteCareer);

// Interests CRUD
router.get('/interests', async (req, res) => { res.json(await Interest.find().sort('name')); });
router.post('/interests', ctrl.createInterest);
router.put('/interests/:id', ctrl.updateInterest);
router.delete('/interests/:id', ctrl.deleteInterest);

// Weaknesses CRUD
router.get('/weaknesses', async (req, res) => { res.json(await Weakness.find().sort('name')); });
router.post('/weaknesses', ctrl.createWeakness);
router.put('/weaknesses/:id', ctrl.updateWeakness);
router.delete('/weaknesses/:id', ctrl.deleteWeakness);

module.exports = router;
