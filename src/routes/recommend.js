const express = require('express');
const router = express.Router();
const { recommend } = require('../controllers/recommend.controller');

// Public route - no auth needed
router.post('/', recommend);

module.exports = router;