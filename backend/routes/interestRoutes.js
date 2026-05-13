const router = require('express').Router();
const Interest = require('../models/Interest');

router.get('/', async (req, res) => { try { res.json(await Interest.find().sort('name')); } catch (e) { res.status(500).json({ message: e.message }); } });
router.get('/:id', async (req, res) => { try { res.json(await Interest.findById(req.params.id)); } catch (e) { res.status(500).json({ message: e.message }); } });

module.exports = router;
