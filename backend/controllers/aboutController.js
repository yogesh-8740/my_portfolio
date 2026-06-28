// backend/controllers/aboutController.js
const AboutModel = require('../models/aboutModel');

const getAbout = async (req, res) => {
    try {
        const about = await AboutModel.getAbout();

        if (!about) {
            return res.status(404).json({ success: false, message: 'About data not found' });
        }

        // Parse education JSON column safely (mysql2 may already return it parsed)
        let education = about.education_json;
        if (typeof education === 'string') {
            education = JSON.parse(education);
        }

        res.status(200).json({
            success: true,
            data: {
                fullName: about.full_name,
                objective: about.objective,
                email: about.email,
                phone: about.phone,
                github: about.github,
                linkedin: about.linkedin,
                education
            }
        });
    } catch (error) {
        console.error('Error fetching about data:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching about data' });
    }
};

module.exports = { getAbout };
