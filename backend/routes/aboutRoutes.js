// backend/routes/aboutRoutes.js
const express = require('express');
const router = express.Router();
const { getAbout } = require('../controllers/aboutController');

// GET /api/about
router.get('/', getAbout);

module.exports = router;
