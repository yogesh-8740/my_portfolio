// backend/models/projectsModel.js
const pool = require('../config/db');

const ProjectsModel = {
    async getAllProjects() {
        const [rows] = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
        return rows;
    },

    async getProjectById(id) {
        const [rows] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
        return rows[0] || null;
    }
};

module.exports = ProjectsModel;
