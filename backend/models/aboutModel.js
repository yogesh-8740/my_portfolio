// backend/models/aboutModel.js
const pool = require('../config/db');

const AboutModel = {
    async getAbout() {
        const [rows] = await pool.query('SELECT * FROM about LIMIT 1');
        return rows[0] || null;
    }
};

module.exports = AboutModel;
