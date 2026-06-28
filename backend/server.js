// backend/server.js
// Main entry point for the Express server

const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const aboutRoutes = require('./routes/aboutRoutes');
const skillsRoutes = require('./routes/skillsRoutes');
const projectsRoutes = require('./routes/projectsRoutes');
const certificatesRoutes = require('./routes/certificatesRoutes');
const contactRoutes = require('./routes/contactRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------------------------------------------
// Middleware
// ---------------------------------------------------
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple request logger
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// ---------------------------------------------------
// Serve frontend static files
// ---------------------------------------------------
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---------------------------------------------------
// API Routes
// ---------------------------------------------------
app.use('/api/about', aboutRoutes);
app.use('/api/skills', skillsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/certificates', certificatesRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ success: true, message: 'Server is running fine' });
});

// ---------------------------------------------------
// Fallback - serve index.html for any non-API route
// ---------------------------------------------------
app.get('*', (req, res, next) => {
    if (req.url.startsWith('/api')) return next();
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// ---------------------------------------------------
// 404 handler for unknown API routes
// ---------------------------------------------------
app.use('/api', (req, res) => {
    res.status(404).json({ success: false, message: 'API route not found' });
});

// ---------------------------------------------------
// Global error handler
// ---------------------------------------------------
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.stack);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

// ---------------------------------------------------
// Start server
// ---------------------------------------------------
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
