// backend/routes/projectsRoutes.js
const express = require('express');
const router = express.Router();
const { getProjects, getProjectById } = require('../controllers/projectsController');

// GET /api/projects
router.get('/', getProjects);

// GET /api/projects/:id
router.get('/:id', getProjectById);

module.exports = router;
