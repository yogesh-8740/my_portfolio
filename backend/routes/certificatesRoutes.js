// backend/routes/certificatesRoutes.js
const express = require('express');
const router = express.Router();
const { getCertificates } = require('../controllers/certificatesController');

// GET /api/certificates
router.get('/', getCertificates);

module.exports = router;
