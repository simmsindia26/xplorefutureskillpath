const express = require('express');
const router = express.Router();

const {
  getCareerRecommendations,
} = require('../controllers/careerRecommendationController');

router.post('/', getCareerRecommendations);

module.exports = router;