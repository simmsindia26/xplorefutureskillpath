const router = require('express').Router();
const Weakness = require('../models/Weakness');

router.get('/', async (req, res) => { try { res.json(await Weakness.find().sort('name')); } catch (e) { res.status(500).json({ message: e.message }); } });
router.get('/:id', async (req, res) => { try { res.json(await Weakness.findById(req.params.id)); } catch (e) { res.status(500).json({ message: e.message }); } });

module.exports = router;
