// backend/controllers/certificatesController.js
const CertificatesModel = require('../models/certificatesModel');

const getCertificates = async (req, res) => {
    try {
        const certificates = await CertificatesModel.getAllCertificates();
        res.status(200).json({ success: true, count: certificates.length, data: certificates });
    } catch (error) {
        console.error('Error fetching certificates:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching certificates' });
    }
};

module.exports = { getCertificates };
