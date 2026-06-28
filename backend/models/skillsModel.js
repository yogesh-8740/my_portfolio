// backend/models/skillsModel.js
const pool = require('../config/db');

const SkillsModel = {
    async getAllSkills() {
        const [rows] = await pool.query('SELECT * FROM skills ORDER BY category, proficiency DESC');
        return rows;
    }
};

module.exports = SkillsModel;
