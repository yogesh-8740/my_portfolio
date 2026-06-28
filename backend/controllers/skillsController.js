// backend/controllers/skillsController.js
const SkillsModel = require('../models/skillsModel');

const getSkills = async (req, res) => {
    try {
        const skills = await SkillsModel.getAllSkills();
        res.status(200).json({ success: true, count: skills.length, data: skills });
    } catch (error) {
        console.error('Error fetching skills:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching skills' });
    }
};

module.exports = { getSkills };
