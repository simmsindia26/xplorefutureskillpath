const router = require('express').Router();
const Career = require('../models/Career');

router.get('/', async (req, res) => { try { res.json(await Career.find().sort('name')); } catch (e) { res.status(500).json({ message: e.message }); } });
router.get('/:id', async (req, res) => { try { res.json(await Career.findById(req.params.id)); } catch (e) { res.status(500).json({ message: e.message }); } });

module.exports = router;
